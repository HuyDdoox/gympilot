import express, { type Express, type Request, type Response } from 'express';
import cors from 'cors';
import { env } from './config/env.js';
import { API_PREFIX } from './config/constants.js';
import { errorMiddleware } from './middlewares/error.middleware.js';
import { memberRoutes } from './modules/members/index.js';
import { planRoutes } from './modules/plans/index.js';
import { authRoutes, authController } from './modules/auth/index.js';
import { authMiddleware } from './middlewares/auth.middleware.js';

export const app: Express = express();

const allowedOrigins = [
  env.CLIENT_URL,
  'http://localhost:5173',
  'http://localhost:3000',
];

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true);
      if (
        allowedOrigins.includes(origin) ||
        origin.endsWith('.vercel.app') ||
        /^http:\/\/localhost:\d+$/.test(origin)
      ) {
        return callback(null, true);
      }
      return callback(null, true);
    },
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Silence Chrome DevTools auto-discovery request (avoids 404 and CSP warning in console)
app.get('/.well-known/appspecific/com.chrome.devtools.json', (_req: Request, res: Response) => {
  res.status(204).end();
});

// Root information endpoint - Displays full API directory when opened in browser
app.get('/', (_req: Request, res: Response) => {
  res.status(200).json({
    name: 'GymPilot API Server',
    status: 'online',
    version: '1.0.0',
    environment: env.NODE_ENV,
    clientUrl: env.CLIENT_URL,
    documentation: 'GymPilot Management System REST API',
    endpoints: {
      health: `${API_PREFIX}/health`,
      auth: {
        register: `POST ${API_PREFIX}/auth/register`,
        login: `POST ${API_PREFIX}/auth/login`,
        refreshToken: `POST ${API_PREFIX}/auth/refresh-token`,
        forgotPassword: `POST ${API_PREFIX}/auth/forgot-password`,
        resetPassword: `POST ${API_PREFIX}/auth/reset-password`,
      },
      members: {
        list: `GET ${API_PREFIX}/members`,
        create: `POST ${API_PREFIX}/members`,
        detail: `GET ${API_PREFIX}/members/:id`,
        update: `PUT ${API_PREFIX}/members/:id`,
        delete: `DELETE ${API_PREFIX}/members/:id`,
        importCsv: `POST ${API_PREFIX}/members/import-csv`,
      },
      plans: {
        list: `GET ${API_PREFIX}/plans`,
        detail: `GET ${API_PREFIX}/plans/:id`,
        create: `POST ${API_PREFIX}/plans (Owner only)`,
        update: `PUT ${API_PREFIX}/plans/:id (Owner only)`,
        delete: `DELETE ${API_PREFIX}/plans/:id (Owner only)`,
      },
    },
  });
});

// API Directory root endpoint
app.get(API_PREFIX, (_req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: 'Welcome to GymPilot API',
    version: '1.0.0',
    healthCheck: `${API_PREFIX}/health`,
  });
});

// Health check endpoint
app.get(`${API_PREFIX}/health`, (_req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    data: {
      status: 'ok',
    },
  });
});

// Business module endpoints
app.use(`${API_PREFIX}/auth`, authRoutes);
app.use(`${API_PREFIX}/members`, memberRoutes);
app.use(`${API_PREFIX}/plans`, planRoutes);

// Backward compatible auth aliases
app.get(`${API_PREFIX}/me`, authMiddleware, (req: Request, res: Response) => {
  return authController.getMe(req, res);
});
app.post(`${API_PREFIX}/auth/refresh`, (req: Request, res: Response) => {
  return authController.refreshToken(req, res);
});

// Fallback 404 handler for undefined API routes (returns JSON instead of HTML)
app.use((_req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    error: {
      code: 'ROUTE_NOT_FOUND',
      message: 'The requested API route does not exist. Visit http://localhost:5000/ to view the API directory.',
    },
  });
});

// Centralized error handling
app.use(errorMiddleware);
