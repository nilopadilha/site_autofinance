import { z } from 'zod';

export const leadSchema = z.object({
  name: z.string().trim().min(2, 'Informe seu nome.'),
  phone: z.string().trim().min(8, 'Informe um telefone válido.'),
  vehicleId: z.string().trim().optional(),
  origin: z.string().trim().optional(),
});

export type LeadInput = z.infer<typeof leadSchema>;
