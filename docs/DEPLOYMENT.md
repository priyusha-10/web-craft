# Deployment Guide

This guide covers deploying the portfolio website to production using free hosting platforms.

## Overview

- **Frontend**: Deploy to Vercel (free tier)
- **Backend**: Deploy to Render.com or Railway.app (free tier)
- **Database**: Google Sheets (free)

## Prerequisites

Before deployment:

✅ Working local development environment  
✅ GitHub repository with your code  
✅ Google Sheets API configured  
✅ Vercel account ([Sign up](https://vercel.com/signup))  
✅ Render account ([Sign up](https://render.com/register)) or Railway account

---

## Part 1: Backend Deployment (Render.com)

### Step 1: Create Render Account

1. Go to [Render.com](https://render.com/)
2. Sign up with GitHub
3. Authorize Render to access your repositories

### Step 2: Create New Web Service

1. Click "New +" > "Web Service"
2. Connect your GitHub repository
3. Select your repository
4. Configure the service:

**Settings**:
- **Name**: `portfolio-backend`
- **Environment**: `Node`
- **Region**: Choose closest to your users
- **Branch**: `main`
- **Root Directory**: `backend`
- **Build Command**: `npm install`
- **Start Command**: `npm start`
- **Plan**: `Free`

### Step 3: Add Environment Variables

In the "Environment" section, add all variables from `.env`:

| Key | Value | Notes |
|-----|-------|-------|
| `NODE_ENV` | `production` | |
| `PORT` | `5000` | Render will override this |
| `GOOGLE_SHEETS_ID` | Your Sheet ID | From Google Sheet URL |
| `GOOGLE_SERVICE_ACCOUNT_EMAIL` | Your service email | From JSON file |
| `GOOGLE_PRIVATE_KEY` | Your private key | **See note below** |
| `FRONTEND_URL` | `https://your-app.vercel.app` | Add after frontend deployment |

> **Important**: For `GOOGLE_PRIVATE_KEY`, paste the entire value including quotes and `\n` characters:
> ```
> "-----BEGIN PRIVATE KEY-----\nMIIE...\n-----END PRIVATE KEY-----\n"
> ```

### Step 4: Deploy

1. Click "Create Web Service"
2. Render will build and deploy automatically
3. Wait for "Live" status (2-3 minutes)
4. Copy your backend URL: `https://portfolio-backend-xxxx.onrender.com`

### Step 5: Test Backend

```bash
curl https://portfolio-backend-xxxx.onrender.com/api/contact/health
```

Expected response:
```json
{
  "success": true,
  "message": "API is running",
  "data": {
    "timestamp": "...",
    "sheetsConnected": true
  }
}
```

---

## Part 2: Frontend Deployment (Vercel)

### Step 1: Create Vercel Account

1. Go to [Vercel](https://vercel.com/)
2. Sign up with GitHub
3. Authorize Vercel

### Step 2: Import Project

1. Click "Add New..." > "Project"
2. Import your GitHub repository
3. Vercel will auto-detect Vite

### Step 3: Configure Project

**Framework Preset**: Vite  
**Root Directory**: `frontend`  
**Build Command**: `npm run build`  
**Output Directory**: `dist`  
**Install Command**: `npm install`

### Step 4: Add Environment Variables

Click "Environment Variables":

| Key | Value |
|-----|-------|
| `VITE_API_URL` | Your Render backend URL (from Part 1) |

Example:
```
VITE_API_URL=https://portfolio-backend-xxxx.onrender.com
```

### Step 5: Deploy

1. Click "Deploy"
2. Wait for deployment (1-2 minutes)
3. You'll get a URL: `https://your-project.vercel.app`

### Step 6: Update Backend CORS

1. Go back to Render dashboard
2. Open your web service
3. Update `FRONTEND_URL` environment variable:
   ```
   FRONTEND_URL=https://your-project.vercel.app
   ```
4. Service will redeploy automatically

---

## Part 3: Alternative - Railway Deployment

### Backend on Railway

1. Go to [Railway.app](https://railway.app/)
2. Sign in with GitHub
3. Click "New Project" > "Deploy from GitHub repo"
4. Select your repository
5. Add environment variables (same as Render)
6. Railway will auto-detect Node.js and deploy

**Pricing**: $5 free credit monthly (sufficient for small projects)

---

## Part 4: Custom Domain (Optional)

### Add Custom Domain to Vercel

1. Go to project settings > "Domains"
2. Add your domain (e.g., `myportfolio.com`)
3. Update DNS records as shown:
   - **Type**: `A` or `CNAME`
   - **Name**: `@` or `www`
   - **Value**: Vercel's servers

### Add Custom Domain to Render

1. Go to web service settings
2. Click "Custom Domain"
3. Add your domain (e.g., `api.myportfolio.com`)
4. Update DNS records

---

## Part 5: Continuous Deployment

### Automatic Deployments

Both Vercel and Render support automatic deployments:

**Trigger**: Push to `main` branch  
**Action**: Automatic rebuild and deployment

### Deployment Workflow

```mermaid
graph LR
    A[Push to GitHub] --> B[Vercel Detects Change]
    A --> C[Render Detects Change]
    B --> D[Build Frontend]
    C --> E[Build Backend]
    D --> F[Deploy Frontend]
    E --> G[Deploy Backend]
    F --> H[Live on Vercel]
    G --> I[Live on Render]
```

---

## Part 6: Post-Deployment Checklist

### Verify Everything Works

- [ ] Frontend loads correctly
- [ ] Backend health check returns `sheetsConnected: true`
- [ ] Contact form submits successfully
- [ ] Data appears in Google Sheet
- [ ] No CORS errors in browser console
- [ ] All animations work smoothly
- [ ] Mobile responsive design works
- [ ] Lighthouse score 90+

### Test Contact Form

1. Open your deployed site
2. Fill out contact form
3. Submit
4. Verify:
   - Toast notification appears
   - Check Google Sheet for new row
   - Check Render logs for successful submission

### Monitor Logs

**Vercel**:
- Dashboard > Project > "Logs" tab
- Real-time function logs

**Render**:
- Dashboard > Service > "Logs" tab
- Real-time service logs

---

## Part 7: Performance Optimization

### Frontend Optimization

Already implemented:
- ✅ Code splitting
- ✅ Lazy loading images
- ✅ Tree shaking
- ✅ Minification
- ✅ Gzip compression (automatic on Vercel)

### Backend Optimization

- ✅ Rate limiting configured
- ✅ Helmet security headers
- ✅ CORS properly configured
- ✅ Error handling

### Render Free Tier Limitations

- **Sleep after 15 minutes of inactivity**
- **Cold start**: 30-60 seconds on first request
- **Solution**: Use a cron job to ping your API every 10 minutes (optional)

**Cron Job Setup** (using cron-job.org):
1. Go to [cron-job.org](https://cron-job.org/)
2. Create free account
3. Add job: `GET https://your-backend.onrender.com/api/contact/health`
4. Schedule: Every 10 minutes

---

## Part 8: Monitoring & Analytics

### Vercel Analytics (Optional)

1. Enable in Vercel dashboard
2. Get real-time traffic metrics
3. Core Web Vitals tracking

### Error Tracking

**Frontend**: Use browser console to monitor errors

**Backend**: Check Render logs:
```bash
# View logs in real-time
Dashboard > Service > Logs
```

---

## Part 9: Updating Your Deployment

### Update Frontend

```bash
git add .
git commit -m "Update: description of changes"
git push origin main
```

Vercel will automatically deploy.

### Update Backend

```bash
git add .
git commit -m "Update: description of changes"
git push origin main
```

Render will automatically deploy.

### Manual Redeploy

**Vercel**: Dashboard > Project > "Deployments" > "Redeploy"

**Render**: Dashboard > Service > "Manual Deploy" > "Deploy latest commit"

---

## Part 10: Troubleshooting

### Frontend Deploys But Shows Blank Page

**Solution**:
1. Check build logs in Vercel
2. Verify `VITE_API_URL` is set correctly
3. Check browser console for errors
4. Ensure all routes are configured properly

### Backend: Google Sheets Connection Failed

**Solution**:
1. Verify service account has edit access
2. Check `GOOGLE_PRIVATE_KEY` format (include quotes and `\n`)
3. Test locally first
4. Check Render environment variables are set correctly

### CORS Errors in Production

**Solution**:
1. Verify `FRONTEND_URL` matches your Vercel URL exactly
2. Include protocol: `https://your-app.vercel.app` (not `www.`)
3. Redeploy backend after updating

### Rate Limiting Issues

If users report "Too many requests":

**Solution**:
1. Adjust rate limits in `backend/src/middlewares/rateLimiter.js`
2. Consider increasing window or max requests
3. Redeploy backend

### Render Free Tier Cold Starts

**Problem**: First request takes 30+ seconds

**Solutions**:
1. Use cron job to keep it warm (see Part 7)
2. Upgrade to paid Render plan ($7/month)
3. Switch to Railway (faster cold starts)

---

## Part 11: Cost Breakdown

| Service | Monthly Cost | Limits |
|---------|--------------|--------|
| Vercel Free | $0 | 100GB bandwidth, unlimited projects |
| Render Free | $0 | 750 hours/month, sleeps after 15min inactivity |
| Google Sheets API | $0 | 60 requests/minute |
| **Total** | **$0** | Perfect for portfolio/personal sites |

### When to Upgrade

Consider paid plans when:
- Backend needs 24/7 uptime (Render $7/month)
- High traffic volume (500+ visitors/day)
- Need faster cold start times
- Require custom SLAs

---

## Part 12: Security Best Practices

Verify before going live:

- [ ] All API keys in environment variables (not in code)
- [ ] `.env` files in `.gitignore`
- [ ] Rate limiting enabled
- [ ] CORS configured correctly
- [ ] Helmet security headers active
- [ ] Input validation on frontend and backend
- [ ] HTTPS enforced (automatic on Vercel/Render)

---

## Support

Need help with deployment?

- **Vercel Docs**: https://vercel.com/docs
- **Render Docs**: https://render.com/docs
- **Contact**: hello@webcraft.studio

---

🎉 **Congratulations!** Your portfolio is now live!

Share your deployed site:
- `https://your-project.vercel.app`

