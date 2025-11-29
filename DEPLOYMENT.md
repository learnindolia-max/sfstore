# CamoKit Deployment Guide

## 🚀 Quick Deployment Steps

Follow these steps to deploy CamoKit to production with free hosting.

---

## Step 1: Push Code to GitHub

### 1.1 Initialize Git Repository (if not done)
```bash
git init
git add .
git commit -m "Initial commit - CamoKit ready for deployment"
```

### 1.2 Create GitHub Repository
1. Go to [GitHub](https://github.com) and login
2. Click "New Repository"
3. Name it: `camokit`
4. Keep it Public (required for free hosting)
5. Don't initialize with README (we already have code)
6. Click "Create Repository"

### 1.3 Push to GitHub
```bash
git remote add origin https://github.com/YOUR_USERNAME/camokit.git
git branch -M main
git push -u origin main
```

---

## Step 2: Deploy Backend to Render

### 2.1 Sign Up for Render
1. Go to [Render.com](https://render.com)
2. Sign up with GitHub account
3. Authorize Render to access your repositories

### 2.2 Create New Web Service
1. Click "New +" → "Web Service"
2. Connect your `camokit` repository
3. Configure the service:
   - **Name**: `camokit-api`
   - **Region**: Singapore (or closest to you)
   - **Branch**: `main`
   - **Root Directory**: (leave empty)
   - **Runtime**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: Free

### 2.3 Add Environment Variables
Click "Advanced" and add these environment variables:

```
MONGODB_URI=mongodb+srv://learnindolia_db_user:xZdElnFnAGIxTxwy@cluster0.j6lnfhh.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
JWT_SECRET=camokit_secret_key_2025_indian_special_forces
RAZORPAY_KEY_ID=rzp_test_RTJ4UYeTuNOfi2
RAZORPAY_KEY_SECRET=7zHV6SUR6Yfw3sLPB2sN5YBC
NODE_ENV=production
PORT=10000
```

### 2.4 Deploy
1. Click "Create Web Service"
2. Wait 5-10 minutes for deployment
3. Your API will be live at: `https://camokit-api.onrender.com`
4. Test it by visiting: `https://camokit-api.onrender.com/health`

---

## Step 3: Deploy Frontend to Vercel

### 3.1 Sign Up for Vercel
1. Go to [Vercel.com](https://vercel.com)
2. Sign up with GitHub account
3. Authorize Vercel to access your repositories

### 3.2 Import Project
1. Click "Add New..." → "Project"
2. Import your `camokit` repository
3. Configure the project:
   - **Framework Preset**: Vite
   - **Root Directory**: (leave as is)
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

### 3.3 Add Environment Variables
Click "Environment Variables" and add:

```
VITE_API_URL=https://camokit-api.onrender.com
VITE_RAZORPAY_KEY_ID=rzp_test_RTJ4UYeTuNOfi2
```

**IMPORTANT**: Make sure to replace `camokit-api` with your actual Render service name if different.

### 3.4 Deploy
1. Click "Deploy"
2. Wait 2-3 minutes for deployment
3. Your site will be live at: `https://camokit.vercel.app` (or similar)

---

## Step 4: Update Backend CORS

After getting your Vercel URL, update the backend CORS configuration:

1. Go to Render dashboard
2. Open your `camokit-api` service
3. Go to "Environment" tab
4. Add new environment variable:
   ```
   FRONTEND_URL=https://your-actual-vercel-url.vercel.app
   ```
5. Click "Save Changes"
6. Service will auto-redeploy

---

## Step 5: Test Your Deployment

### 5.1 Test Backend
Visit: `https://camokit-api.onrender.com`
Should see: `{"message":"Camokit API Server Running","status":"healthy",...}`

### 5.2 Test Frontend
1. Visit your Vercel URL
2. Navigate through all pages (Home, Garud, Marcos, Para SF)
3. Verify badge images load correctly

### 5.3 Test Authentication
1. Click "Login" button
2. Register a new account
3. Login with credentials
4. Verify you're logged in

### 5.4 Test Payment Flow
1. Go to any SF unit page
2. Add products to cart
3. Click "Checkout with Razorpay"
4. Use Razorpay test card:
   - Card: `4111 1111 1111 1111`
   - CVV: Any 3 digits
   - Expiry: Any future date
5. Complete payment
6. Verify success message

---

## 🎉 Your Site is Live!

Share your public URLs:
- **Frontend**: `https://your-site.vercel.app`
- **Backend API**: `https://camokit-api.onrender.com`

---

## 📝 Important Notes

### Free Tier Limitations

**Render Free Tier:**
- Service spins down after 15 minutes of inactivity
- First request after spin-down takes 30-60 seconds (cold start)
- 750 hours/month free (enough for testing)

**Vercel Free Tier:**
- 100 GB bandwidth/month
- Unlimited deployments
- Automatic SSL certificates
- Global CDN

**MongoDB Atlas Free Tier:**
- 512 MB storage
- Shared cluster
- Enough for thousands of users

### Custom Domain (Optional)

To use a custom domain:
1. Buy domain from Namecheap/GoDaddy
2. In Vercel: Settings → Domains → Add Domain
3. Follow DNS configuration instructions
4. SSL certificate auto-configured

### Monitoring

**Render Dashboard:**
- View logs in real-time
- Monitor service health
- Check deployment history

**Vercel Dashboard:**
- View deployment logs
- Monitor bandwidth usage
- Check build status

---

## 🔧 Troubleshooting

### Backend not responding
- Check Render logs for errors
- Verify environment variables are set
- Check MongoDB connection string

### Frontend can't connect to backend
- Verify `VITE_API_URL` is correct
- Check CORS settings in backend
- Open browser console for errors

### Payment not working
- Verify Razorpay keys are correct
- Check browser console for errors
- Ensure user is logged in

### Images not loading
- Check if images are in `/public/images`
- Verify image paths are correct
- Check browser network tab

---

## 🔄 Updating Your Site

### Update Code
```bash
git add .
git commit -m "Your update message"
git push
```

Both Vercel and Render will **automatically redeploy** when you push to GitHub!

---

## 💡 Next Steps

1. **Test thoroughly** with different devices
2. **Share the link** with friends for feedback
3. **Monitor usage** in dashboards
4. **Add more products** to your catalog
5. **Customize branding** as needed

---

## 📞 Support

If you encounter issues:
- Check Render logs: Dashboard → Logs
- Check Vercel logs: Deployment → View Function Logs
- Check browser console: F12 → Console tab

---

**Congratulations! Your CamoKit e-commerce site is now live and accessible to everyone! 🎖️**
