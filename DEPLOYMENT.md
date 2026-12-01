# 🚀 SaveBite Deployment Guide

SaveBite is organized into a clean **Frontend + Backend Monorepo** architecture designed for effortless 1-click cloud deployment or local development.

```
SaveBite/
├── frontend/             # React 18 + Vite + Tailwind CSS (Port 3000)
├── backend/              # Express.js REST API Server (Port 5000)
├── vercel.json           # 1-Click Vercel Deployment config
├── render.yaml           # 1-Click Render Deployment blueprint
├── docker-compose.yml    # Docker container deployment
└── README.md             # Project & Innovation Grant Overview
```

---

## Option 1: Deploy on Cloud (Free Tier Friendly)

### A. Deploy Frontend on Vercel (Recommended)
1. Push your repository to GitHub.
2. Go to [Vercel](https://vercel.com) and click **"Add New Project"**.
3. Select your repository and choose either configuration:
   - **Option 1 (Subfolder Root - Recommended):** Set **Root Directory** to `frontend`. Vercel will automatically use `frontend/vercel.json` (`Framework: Vite`, `Build Command: npm run build`, `Output Directory: dist`). Leave manual Build/Output overrides turned **OFF**.
   - **Option 2 (Repo Root):** Leave **Root Directory** as `./`. Vercel will use the root `vercel.json` (`Build Command: npm run build`, `Output Directory: frontend/dist`).
4. Set Environment Variable (if connecting to a deployed backend):
   - `VITE_API_URL`: Your deployed backend URL (e.g., `https://savebite-backend.onrender.com`)
5. Click **Deploy**!

---

### B. Deploy Backend on Render / Railway
#### On Render:
1. Go to [Render.com](https://render.com) and click **"New +" -> "Web Service"**.
2. Connect your GitHub repository.
3. Configure:
   - **Root Directory:** `backend`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Environment Variables:**
     - `NODE_ENV`: `production`
     - `PORT`: `5000`
4. Click **Create Web Service**!

---

### C. Deploy Full-Stack as a Single Service (Express serving Frontend)
The Express backend (`backend/src/server.js`) can automatically serve the built React frontend from `frontend/dist`:
1. Build frontend:
   ```bash
   npm --prefix frontend run build
   ```
2. Start backend in production:
   ```bash
   npm --prefix backend start
   ```
3. Open `http://localhost:5000` to access the entire application from a single port!

---

## Option 2: Run with Docker

To run both frontend and backend in isolated containers:

```bash
# Build and start all services
docker-compose up --build
```

- Frontend available at: `http://localhost:3000`
- Backend API available at: `http://localhost:5000`

---

## Option 3: Local Development (Terminal)

### Running Frontend:
```bash
cd frontend
npm run dev
```
Runs at **`http://localhost:3000`**

### Running Backend:
```bash
cd backend
npm run dev
```
Runs at **`http://localhost:5000`**

### Health Check Endpoint:
Visit `http://localhost:5000/api/health` to verify the backend is online.
