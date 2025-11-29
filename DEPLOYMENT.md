# 🚀 Deployment Guide - SubTrackify

This guide will walk you through deploying SubTrackify to **Render** (Backend) and **Vercel** (Frontend).

---

## 📋 Prerequisites

Before deploying, ensure you have:

- ✅ A GitHub account with your code pushed to a repository
- ✅ MongoDB Atlas account (or your MongoDB connection string)
- ✅ Render account ([sign up here](https://render.com))
- ✅ Vercel account ([sign up here](https://vercel.com))
- ✅ All your service API keys ready (Arcjet, Upstash, Gmail App Password)

---

## 🔧 Step 1: Deploy Backend to Render

### 1.1 Prepare Your Backend

Your backend is already configured for deployment. The CORS settings will automatically use the `FRONTEND_URL` environment variable.

### 1.2 Create a Render Web Service

1. **Log in to Render**

   - Go to [render.com](https://render.com) and sign in
   - Click **"New +"** → **"Web Service"**

2. **Connect Your Repository**

   - Connect your GitHub account if not already connected
   - Select your repository: `SubTrackify`
   - Click **"Connect"**

3. **Configure the Service**

   - **Name**: `subtrackify-backend` (or any name you prefer)
   - **Region**: Choose closest to your users (e.g., `Oregon (US West)`)
   - **Branch**: `main` (or your deployment branch)
   - **Root Directory**: `backend`
   - **Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Instance Type**: Choose `Free` (or upgrade for better performance)

4. **Set Environment Variables**

   Click **"Advanced"** → **"Add Environment Variable"** and add all of these:

   ```env
   # Server Configuration
   NODE_ENV=production
   PORT=10000
   SERVER_URL=https://your-backend-name.onrender.com
   FRONTEND_URL=https://your-frontend-name.vercel.app

   # Database
   DB_URI=your_mongodb_atlas_connection_string

   # JWT Authentication
   JWT_SECRET=your_super_secret_jwt_key_min_32_characters
   JWT_EXPIRES_IN=7d

   # Arcjet Security
   ARCJET_KEY=your_arcjet_api_key
   ARCJET_ENV=production

   # Upstash Workflows
   QSTASH_URL=https://qstash.upstash.io
   QSTASH_TOKEN=your_qstash_token

   # Email Configuration
   EMAIL_PASSWORD=your_gmail_app_password
   ```

   **Important Notes:**

   - Replace `your-backend-name.onrender.com` with your actual Render URL (you'll get this after deployment)
   - **For `FRONTEND_URL`**: Initially, you can leave this empty or set a placeholder. You'll update it after deploying the frontend to Vercel. The code handles missing `FRONTEND_URL` gracefully in development.
   - For `JWT_SECRET`, generate a strong random string (at least 32 characters)
   - Use your production MongoDB Atlas connection string
   - **Note**: `FRONTEND_URL` is optional for initial backend deployment but **required** after frontend is deployed for CORS to work properly

5. **Deploy**

   - Click **"Create Web Service"**
   - Render will start building and deploying your backend
   - Wait for the deployment to complete (usually 2-5 minutes)
   - Once deployed, you'll get a URL like: `https://subtrackify-backend.onrender.com`

6. **Update Environment Variables**
   - After deployment, go to **"Environment"** tab
   - Update `SERVER_URL` to your actual Render URL: `https://your-backend-name.onrender.com`
   - Save and redeploy if needed

### 1.3 Verify Backend Deployment

1. Visit your Render URL: `https://your-backend-name.onrender.com`
2. You should see: `"Welcome to the Subscription Tracker API!"`
3. Check the logs in Render dashboard for any errors

---

## 🎨 Step 2: Deploy Frontend to Vercel

### 2.1 Prepare Your Frontend

Your frontend is already configured to use the `VITE_API_BASE_URL` environment variable.

### 2.2 Create a Vercel Project

1. **Log in to Vercel**

   - Go to [vercel.com](https://vercel.com) and sign in
   - Click **"Add New..."** → **"Project"**

2. **Import Your Repository**

   - Connect your GitHub account if not already connected
   - Select your repository: `SubTrackify`
   - Click **"Import"**

3. **Configure the Project**

   - **Framework Preset**: `Vite`
   - **Root Directory**: `frontend` (click **"Edit"** and set it)
   - **Build Command**: `npm run build` (should be auto-detected)
   - **Output Directory**: `dist` (should be auto-detected)
   - **Install Command**: `npm install` (should be auto-detected)

4. **Set Environment Variables**

   Click **"Environment Variables"** and add:

   ```env
   VITE_API_BASE_URL=https://your-backend-name.onrender.com
   ```

   **Important:**

   - Replace `your-backend-name.onrender.com` with your actual Render backend URL
   - Make sure there's **NO trailing slash** at the end

5. **Deploy**
   - Click **"Deploy"**
   - Vercel will build and deploy your frontend
   - Wait for deployment to complete (usually 1-3 minutes)
   - Once deployed, you'll get a URL like: `https://subtrackify.vercel.app`

### 2.3 Update Backend CORS

After getting your Vercel frontend URL:

1. Go back to **Render Dashboard**
2. Navigate to your backend service
3. Go to **"Environment"** tab
4. Update `FRONTEND_URL` to your Vercel URL: `https://your-frontend-name.vercel.app`
5. Click **"Save Changes"**
6. Render will automatically redeploy with the new CORS settings

### 2.4 Verify Frontend Deployment

1. Visit your Vercel URL: `https://your-frontend-name.vercel.app`
2. Try signing up or signing in
3. Check browser console (F12) for any CORS or API errors

---

## 🔒 Step 3: CORS Configuration Explained

### How CORS Works in Your App

Your backend is configured to:

- ✅ Allow requests from your production frontend (Vercel)
- ✅ Allow requests from localhost during development
- ✅ Support credentials (cookies, authorization headers)
- ✅ Block unauthorized origins

### CORS Flow

1. **Frontend** (Vercel) makes a request to **Backend** (Render)
2. **Backend** checks if the request origin matches `FRONTEND_URL`
3. If match → Request allowed ✅
4. If no match → Request blocked ❌

### Troubleshooting CORS Issues

**Problem**: `CORS policy: No 'Access-Control-Allow-Origin' header`

**Solutions:**

1. ✅ Verify `FRONTEND_URL` in Render matches your Vercel URL exactly
2. ✅ Check for trailing slashes (should be none)
3. ✅ Ensure `VITE_API_BASE_URL` in Vercel matches your Render URL
4. ✅ Check browser console for the exact error message
5. ✅ Verify both services are deployed and running

**Common Mistakes:**

- ❌ Using `http://` instead of `https://`
- ❌ Including trailing slash: `https://example.com/` (should be `https://example.com`)
- ❌ Mismatched URLs (typos, different subdomains)

---

## 📝 Step 4: Post-Deployment Checklist

### Backend (Render)

- [ ] Backend URL is accessible
- [ ] All environment variables are set correctly
- [ ] MongoDB connection is working
- [ ] API endpoints respond correctly
- [ ] `FRONTEND_URL` is set to your Vercel URL

### Frontend (Vercel)

- [ ] Frontend URL is accessible
- [ ] `VITE_API_BASE_URL` is set to your Render URL
- [ ] Can sign up new users
- [ ] Can sign in existing users
- [ ] Can create subscriptions
- [ ] No CORS errors in browser console

### Integration Testing

- [ ] Test sign up flow
- [ ] Test sign in flow
- [ ] Test creating a subscription
- [ ] Test viewing subscriptions
- [ ] Test updating user profile
- [ ] Test email reminders (if configured)

---

## 🔄 Step 5: Updating Deployments

### Updating Backend

1. Push changes to your GitHub repository
2. Render will automatically detect changes and redeploy
3. Monitor the deployment logs in Render dashboard

### Updating Frontend

1. Push changes to your GitHub repository
2. Vercel will automatically detect changes and redeploy
3. Monitor the deployment logs in Vercel dashboard

### Manual Redeploy

**Render:**

- Go to your service → **"Manual Deploy"** → **"Deploy latest commit"**

**Vercel:**

- Go to your project → **"Deployments"** → Click **"..."** → **"Redeploy"**

---

## 🐛 Troubleshooting

### Backend Issues

**Problem**: Backend won't start

- ✅ Check all environment variables are set
- ✅ Verify MongoDB connection string is correct
- ✅ Check Render logs for specific error messages
- ✅ Ensure `PORT` is set (Render uses port 10000 by default)

**Problem**: Database connection failed

- ✅ Verify MongoDB Atlas IP whitelist includes `0.0.0.0/0` (allows all IPs)
- ✅ Check database user credentials
- ✅ Verify connection string format

### Frontend Issues

**Problem**: Frontend can't connect to backend

- ✅ Verify `VITE_API_BASE_URL` is correct
- ✅ Check backend is running and accessible
- ✅ Test backend URL directly in browser
- ✅ Check browser console for specific errors

**Problem**: CORS errors

- ✅ Verify `FRONTEND_URL` in backend matches frontend URL exactly
- ✅ Check both URLs use `https://`
- ✅ Ensure no trailing slashes
- ✅ Clear browser cache and try again

### Email Issues

**Problem**: Email reminders not sending

- ✅ Verify `EMAIL_PASSWORD` is correct (Gmail App Password)
- ✅ Check `SERVER_URL` is accessible from internet
- ✅ Verify Upstash credentials are correct
- ✅ Check Render logs for email sending errors

---

## 📚 Additional Resources

- [Render Documentation](https://render.com/docs)
- [Vercel Documentation](https://vercel.com/docs)
- [MongoDB Atlas Setup](https://www.mongodb.com/docs/atlas/getting-started/)
- [CORS Explained](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS)

---

## 🎉 You're Done!

Your SubTrackify application should now be live and accessible to users worldwide!

**Your URLs:**

- Backend: `https://your-backend-name.onrender.com`
- Frontend: `https://your-frontend-name.vercel.app`

Remember to:

- Keep your environment variables secure
- Monitor your deployments regularly
- Set up custom domains if needed (optional)
- Consider upgrading from free tiers for production use

---

**Need Help?** Check the troubleshooting section above or review the logs in Render/Vercel dashboards.
