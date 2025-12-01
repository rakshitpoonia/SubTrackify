import { emailTemplates } from './email-template.js'
import dayjs from 'dayjs'
import transporter, { accountEmail } from '../config/nodemailer.js'

export const sendReminderEmail = async ({ to, type, subscription }) => {
  if(!to || !type) throw new Error('Missing required parameters');

  const template = emailTemplates.find((t) => t.label === type);

  if(!template) throw new Error('Invalid email type');

  const mailInfo = {
    userName: subscription.user.name,
    subscriptionName: subscription.name,
    renewalDate: dayjs(subscription.renewalDate).format('MMM D, YYYY'),
    planName: subscription.name,
    price: `${subscription.currency} ${subscription.price} (${subscription.frequency})`,
    paymentMethod: subscription.paymentMethod,
  }

  const message = template.generateBody(mailInfo);
  const subject = template.generateSubject(mailInfo);

  const mailOptions = {
    from: accountEmail,
    to: to,
    subject: subject,
    html: message,
  }

  // Retry logic with exponential backoff
  const maxRetries = 3;
  let lastError = null;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      console.log(`Attempting to send email (attempt ${attempt}/${maxRetries})...`);
      
      // Use promise-based approach with timeout
      const sendPromise = transporter.sendMail(mailOptions);
      
      // Add an additional timeout wrapper (90 seconds)
      const timeoutPromise = new Promise((_, reject) => {
        setTimeout(() => reject(new Error('Email send timeout after 90 seconds')), 90000);
      });
      
      const info = await Promise.race([sendPromise, timeoutPromise]);
      
      console.log('Email sent successfully:', info.messageId);
      console.log('Response:', info.response);
      return info;
    } catch (error) {
      lastError = error;
      
      // Log detailed error information
      console.error(`Email send attempt ${attempt} failed:`, {
        code: error.code,
        command: error.command,
        message: error.message,
        attempt: attempt,
        maxRetries: maxRetries,
      });

      // If it's the last attempt, don't wait
      if (attempt === maxRetries) {
        break;
      }

      // Exponential backoff: wait 2^attempt seconds (2s, 4s, 8s)
      const waitTime = Math.pow(2, attempt) * 1000;
      console.log(`Waiting ${waitTime / 1000}s before retry...`);
      await new Promise(resolve => setTimeout(resolve, waitTime));
    }
  }

  // All retries failed
  console.error('All email send attempts failed. Last error:', {
    code: lastError?.code,
    command: lastError?.command,
    message: lastError?.message,
    stack: lastError?.stack,
  });
  
  throw new Error(`Failed to send email after ${maxRetries} attempts: ${lastError?.message || 'Unknown error'}`);
}