import dayjs from "dayjs";
import { createRequire } from "module";
const require = createRequire(import.meta.url);
const { serve } = require("@upstash/workflow/express");
import Subscription from "../models/subscription.model.js";
import { sendReminderEmail } from "../utils/send-email.js";

const REMINDERS = [7, 5, 2, 1];

export const sendReminders = serve(async (context) => {
  console.log("Workflow triggered - sendReminders");
  const { subscriptionId } = context.requestPayload;
  console.log(`Processing reminder workflow for subscription: ${subscriptionId}`);
  
  const subscription = await fetchSubscription(context, subscriptionId);

  if (!subscription) {
    console.log(`Subscription ${subscriptionId} not found. Stopping workflow.`);
    return;
  }

  if (subscription.status !== "active") {
    console.log(`Subscription ${subscriptionId} is not active (status: ${subscription.status}). Stopping workflow.`);
    return;
  }

  const renewalDate = dayjs(subscription.renewalDate);

  if (renewalDate.isBefore(dayjs())) {
    console.log(
      `Renewal date has passed for subscription ${subscriptionId}. Stopping workflow.`
    );
    return;
  }

  for (const daysBefore of REMINDERS) {
    const reminderDate = renewalDate.subtract(daysBefore, "day");

    if (reminderDate.isAfter(dayjs())) {
      await sleepUntilReminder(
        context,
        `Reminder ${daysBefore} days before`,
        reminderDate
      );
    }

    if (dayjs().isSame(reminderDate, "day")) {
      await triggerReminder(
        context,
        `${daysBefore} days before reminder`,
        subscription
      );
    }
  }
});

const fetchSubscription = async (context, subscriptionId) => {
  return await context.run("get subscription", async () => {
    return Subscription.findById(subscriptionId).populate("user", "name email");
  });
};

const sleepUntilReminder = async (context, label, date) => {
  console.log(`Sleeping until ${label} reminder at ${date}`);
  await context.sleepUntil(label, date.toDate());
};

const triggerReminder = async (context, label, subscription) => {
  return await context.run(label, async () => {
    console.log(`Triggering ${label} reminder for subscription: ${subscription.name}`);
    console.log(`Sending email to: ${subscription.user.email}`);

    try {
      await sendReminderEmail({
        to: subscription.user.email,
        type: label,
        subscription,
      });
      console.log(`Successfully sent ${label} reminder email`);
    } catch (emailError) {
      // Log the error but don't fail the workflow
      // This allows the workflow to continue even if email sending fails
      console.error(`Failed to send ${label} reminder email after all retries:`, {
        error: emailError.message,
        subscriptionId: subscription._id,
        subscriptionName: subscription.name,
        userEmail: subscription.user.email,
        label: label,
      });
      // Don't throw - allow workflow to continue to next reminder
      // The email failure is logged but doesn't stop the workflow
    }
  });
};
