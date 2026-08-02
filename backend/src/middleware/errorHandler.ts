import { NextFunction, Request, Response } from 'express';
import { ZodError } from 'zod';
import { MulterError } from 'multer';

export const notFoundHandler = (_req: Request, res: Response) => {
  res.status(404).json({ message: 'Rota não encontrada.' });
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const errorHandler = (err: any, _req: Request, res: Response, _next: NextFunction) => {
  if (err instanceof ZodError) {
    return res.status(400).json({
      message: 'Dados inválidos.',
      errors: err.issues.map((issue) => ({ path: issue.path.join('.'), message: issue.message })),
    });
  }

  if (err instanceof MulterError) {
    return res.status(400).json({ message: `Erro no upload: ${err.message}` });
  }

  if (err?.code === 'P2025') {
    return res.status(404).json({ message: 'Registro não encontrado.' });
  }

  console.error(err);
  res.status(err?.status || 500).json({ message: err?.message || 'Erro interno do servidor.' });
};
