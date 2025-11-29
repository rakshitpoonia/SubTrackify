# 🔧 Workflow Reminder Fix - Deployment Issues

## Issues Fixed

### 1. **Arcjet Middleware Blocking Upstash Webhooks** ✅

- **Problem**: Arcjet middleware was protecting ALL routes, including `/workflows`, which blocked Upstash from calling the workflow endpoint
- **Solution**: Moved workflow routes registration BEFORE arcjet middleware so Upstash webhooks can reach the endpoint

### 2. **Missing Error Handling** ✅

- **Problem**: Workflow trigger failures were silent - no logging or error messages
- **Solution**: Added comprehensive error handling and logging throughout the workflow process

### 3. **CORS Configuration** ✅

- **Problem**: CORS might block requests (though it was already configured to allow no-origin requests)
- **Solution**: Added production logging for blocked CORS requests to help debug

## Changes Made

### `backend/app.js`

- Moved `/workflows` route registration BEFORE `arcjetMiddleware`
- Added CORS logging for production debugging

### `backend/controllers/subscription.controller.js`

- Added error handling for workflow trigger
- Added logging for workflow URL and success/failure
- Made workflow failure non-blocking (subscription still created)
- Added SERVER_URL validation

### `backend/controllers/workflow.controller.js`

- Added comprehensive logging throughout the workflow
- Added error handling for email sending
- Better logging for debugging workflow execution

## Deployment Checklist

### ✅ Verify Environment Variables in Render

Make sure these are set correctly in your Render dashboard:

1. **SERVER_URL** (CRITICAL)

   ```
   https://your-backend-name.onrender.com
   ```

   - Must be your actual Render backend URL
   - Must use `https://` (not `http://`)
   - No trailing slash

2. **QSTASH_TOKEN**

   - Your Upstash QStash token
   - Should be the same one that works locally

3. **QSTASH_URL**

   ```
   https://qstash.upstash.io
   ```

4. **EMAIL_PASSWORD**
   - Your Gmail app password
   - Should be the same one that works locally

### ⚠️ Render Free Tier Limitation

**Important**: Render's free tier services **spin down after 15 minutes of inactivity**. This means:

- When Upstash tries to call your workflow endpoint, the service might be sleeping
- The first request will wake up the service (takes ~30-60 seconds)
- This can cause workflow timeouts

**Solutions:**

1. **Upgrade to paid tier** - Services stay awake 24/7
2. **Use a service like UptimeRobot** - Ping your service every 5 minutes to keep it awake
3. **Increase retries** - Change `retries: 0` to `retries: 3` in workflow trigger (but this won't help if service is sleeping)

### 🔍 How to Debug

1. **Check Render Logs**

   - Go to Render Dashboard → Your Service → Logs
   - Look for:
     - `Triggering workflow for subscription...`
     - `Workflow triggered successfully. Run ID: ...`
     - `Failed to trigger workflow: ...`
     - `Workflow triggered - sendReminders`
     - `Processing reminder workflow for subscription: ...`

2. **Check Upstash Dashboard**

   - Go to [Upstash Console](https://console.upstash.com)
   - Check QStash → Messages/Logs
   - Look for failed webhook calls

3. **Test Workflow Endpoint Manually**

   ```bash
   curl -X POST https://your-backend-name.onrender.com/workflows/subscription/reminder \
     -H "Content-Type: application/json" \
     -d '{"subscriptionId": "your-subscription-id"}'
   ```

4. **Verify SERVER_URL**
   - In Render logs, check if `SERVER_URL` is logged correctly
   - The workflow URL should be: `https://your-backend-name.onrender.com/workflows/subscription/reminder`

## Testing After Deployment

1. **Create a test subscription** with a renewal date 1-2 days in the future
2. **Check Render logs** for workflow trigger messages
3. **Check Upstash dashboard** for workflow execution
4. **Wait for reminder time** and check if email is sent
5. **Check email inbox** (and spam folder)

## Common Issues

### Issue: "SERVER_URL is not set!"

- **Fix**: Add `SERVER_URL` environment variable in Render dashboard

### Issue: "Failed to trigger workflow"

- **Check**: Render logs for detailed error message
- **Common causes**:
  - Invalid SERVER_URL
  - Upstash token incorrect
  - Network issues
  - Service is sleeping (free tier)

### Issue: Workflow triggered but no emails

- **Check**:
  - Render logs for email sending errors
  - Gmail app password is correct
  - Email is not in spam folder
  - Subscription status is "active"

### Issue: "CORS blocked origin"

- **Check**: Render logs for blocked origin
- **Note**: Upstash requests have no origin, so they should be allowed

## Next Steps

1. ✅ Commit and push these changes
2. ✅ Verify all environment variables in Render
3. ✅ Deploy to Render
4. ✅ Test by creating a subscription
5. ✅ Monitor logs for workflow execution
6. ✅ Check if emails are being sent

---

**Note**: If you're on Render free tier and workflows still don't work reliably, consider:

- Upgrading to paid tier ($7/month)
- Using a service pinger to keep the service awake
- Moving to a different hosting provider that doesn't spin down (like Railway, Fly.io, etc.)
