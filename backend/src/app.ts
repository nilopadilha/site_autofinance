import express from 'express';
import cors from 'cors';
import vehiclesRouter from './routes/vehicles.routes';
import leadsRouter from './routes/leads.routes';
import { errorHandler, notFoundHandler } from './middleware/errorHandler';
import { uploadDirPath } from './middleware/upload';

const isLocalhostOrigin = (origin: string) => /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);

const extraAllowedOrigins = (process.env.CORS_ORIGIN || '')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

export const createApp = () => {
  const app = express();

  app.use(
    cors({
      origin: (origin, callback) => {
        // Sem origin (curl, apps mobile, mesma origem) ou qualquer porta local (Vite
        // costuma trocar de porta quando a padrão já está em uso) são sempre aceitos.
        if (!origin || isLocalhostOrigin(origin) || extraAllowedOrigins.includes(origin)) {
          return callback(null, true);
        }
        callback(new Error(`Origem não permitida pelo CORS: ${origin}`));
      },
    })
  );
  app.use(express.json());
  app.use('/uploads', express.static(uploadDirPath));

  app.get('/health', (_req, res) => res.json({ status: 'ok' }));

  app.use('/api/vehicles', vehiclesRouter);
  app.use('/api/leads', leadsRouter);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
};
