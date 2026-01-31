# Deployment Guide

This project is configured for auto-deployment on Render (Backend) and Vercel (Frontend).

## 1. Backend (Render)
1.  Push this repository to **GitHub**.
2.  Go to [dashboard.render.com](https://dashboard.render.com/).
3.  Click **New +** -> **Web Service**.
4.  Connect your GitHub repository.
5.  **Settings**:
    *   **Root Directory**: `server`
    *   **Build Command**: `npm install`
    *   **Start Command**: `node index.js`
    *   **Instance Type**: Free
    *   **Environment Variables**:
        *   `PORT`: `10000` (or leave default, Render sets this)
6.  Click **Deploy**.
7.  **Copy the Backend URL** (e.g., `https://my-app.onrender.com`).

## 2. Frontend (Vercel)
1.  Go to [vercel.com](https://vercel.com).
2.  Click **Add New...** -> **Project**.
3.  Import the same GitHub repository.
4.  **Settings**:
    *   **Framework Preset**: Vite
    *   **Root Directory**: `client`
5.  **Environment Variables**:
    *   Name: `VITE_BACKEND_URL`
    *   Value: `https://exclude-trailing-slash-of-your-backend-url.onrender.com/translate` (Ensure it points to the endpoint if needed, or just the base URL depending on your client code. **Correction**: The client code adds `/translate` so the Env Var should be just the BASE URL like `https://my-app.onrender.com`? *Wait, let's check code.*
    *   *Code check*: `const API_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000/translate';` -> It expects the FULL URL including `/translate` if you overwrite it, or you can change the code to append it.
    *   **Recommendation**: Set `VITE_BACKEND_URL` to the **full endpoint URL**: `https://my-backend.onrender.com/translate`
6.  Click **Deploy**.

## Auto-Deployment
Once set up, any push to the `main` branch will trigger:
1.  Render to rebuild the backend.
2.  Vercel to rebuild the frontend.

## Local Development
1.  **Backend**: `cd server && node index.js`
2.  **Frontend**: `cd client && npm run dev`
