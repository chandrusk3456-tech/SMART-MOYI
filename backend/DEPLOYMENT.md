# Render deployment

Create the backend as a **Web Service** with the Node runtime. The backend is
inside the `backend` directory, so use these settings:

- Root Directory: `backend`
- Build Command: `npm ci && npm run build`
- Start Command: `npm start`
- Health Check Path: `/health`

Create the frontend as a separate **Web Service** with the Node runtime. The
frontend is inside the `frontend` directory, so use these settings:

- Root Directory: `frontend`
- Build Command: `npm ci && npm run build`
- Start Command: `npm start`
- Health Check Path: `/`

The frontend service must use `frontend` as its root directory. Running
`yarn start` or `npm start` from the repository root fails because the root
does not contain a `package.json`.

Do not select Docker for this service. This repository also contains a
frontend Dockerfile, so a Docker service configured at the repository root can
look for the wrong file and fail before the backend is built.

Required environment variables:

- `NODE_ENV=production`
- `DATABASE_URL`: MongoDB Atlas connection string used by Prisma
- `FRONTEND_URL`: deployed frontend origin, for example
  `https://your-frontend.onrender.com`
- `ADMIN_EMAIL`
- `ADMIN_PASSWORD`

Optional environment variables:

- `REDIS_URL`: Redis connection URL. Without it, background notification
  queues run in synchronous fallback mode.

Never commit `.env`; enter these values in Render's Environment page.