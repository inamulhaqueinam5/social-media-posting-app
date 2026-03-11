# Render.com Deployment Guide

This guide will help you deploy your full-stack social media posting application to Render.com.

## 🚀 Quick Start

### Step 1: Create Backend Service

1. Go to [Render.com](https://render.com) and sign in with GitHub
2. Click "New Web Service"
3. Connect your GitHub repository: `inamulhaqueinam5/social-media-posting-app`
4. Configure the backend service:

**Settings:**
- **Name**: `social-media-backend`
- **Region**: Choose closest to you (e.g., Oregon, Dallas, Frankfurt)
- **Branch**: `main`
- **Runtime**: Node.js
- **Build Command**: `cd Backend && npm install`
- **Start Command**: `cd Backend && node server.js`

**Environment Variables:**
Add these environment variables in the "Environment" tab:

```
MONGO_URI=mongodb+srv://inam:inaminaminam@cluster0.n5eqbxr.mongodb.net/social-media-app
IMAGEKIT_PRIVATE_KEY=private_ubWvuvmWQbPIsgBl9rrSTqLmMHY=
IMAGEKIT_PUBLIC_KEY=public_TEnetEwKI24hrLpG4pXiO051ODQ=
IMAGEKIT_URL_ENDPOINT=https://ik.imagekit.io/wr0zbxinz
```

### Step 2: Create Frontend Service

1. Click "New Static Site"
2. Connect the same GitHub repository
3. Configure the frontend service:

**Settings:**
- **Name**: `social-media-frontend`
- **Branch**: `main`
- **Build Command**: `cd Frontend && npm run build`
- **Publish Directory**: `Frontend/dist`

**Environment Variables:**
Add this environment variable in the "Environment" tab:

```
REACT_APP_API_URL=https://social-media-backend.onrender.com
```

### Step 3: Update Backend URL in Frontend

After your backend is deployed, update the frontend environment variable:

1. Go to your frontend service settings
2. Update `REACT_APP_API_URL` to your actual backend URL
3. Example: `https://social-media-backend-abc123.onrender.com`

### Step 4: Deploy

1. Click "Create Web Service" for backend
2. Click "Create Static Site" for frontend
3. Wait for both services to deploy (2-5 minutes)

## 📋 Environment Variables Reference

### Backend Service
| Variable | Description | Example |
|----------|-------------|---------|
| `MONGO_URI` | MongoDB Atlas connection string | `mongodb+srv://user:pass@cluster.mongodb.net/db` |
| `IMAGEKIT_PRIVATE_KEY` | ImageKit private key | `private_yourkeyhere` |
| `IMAGEKIT_PUBLIC_KEY` | ImageKit public key | `public_yourkeyhere` |
| `IMAGEKIT_URL_ENDPOINT` | ImageKit URL endpoint | `https://ik.imagekit.io/yourid` |

### Frontend Service
| Variable | Description | Example |
|----------|-------------|---------|
| `REACT_APP_API_URL` | Backend API URL | `https://social-media-backend.onrender.com` |

## 🔧 Troubleshooting

### Common Issues

1. **Backend won't start**
   - Check environment variables are set correctly
   - Verify MongoDB URI is valid
   - Check logs in Render dashboard

2. **Frontend can't connect to backend**
   - Ensure `REACT_APP_API_URL` is set correctly
   - Check that backend is deployed and running
   - Verify CORS settings (already configured in backend)

3. **Image upload fails**
   - Check ImageKit credentials
   - Verify ImageKit account has sufficient quota
   - Check ImageKit dashboard for errors

### Getting Help

- Render.com Documentation: https://render.com/docs
- MongoDB Atlas: https://docs.mongodb.com/atlas/
- ImageKit: https://docs.imagekit.io/

## 🎉 Success!

Once both services are deployed, you'll have:
- **Frontend URL**: `https://social-media-frontend-abc123.onrender.com`
- **Backend URL**: `https://social-media-backend-abc123.onrender.com`

Your application is now live and ready to use!