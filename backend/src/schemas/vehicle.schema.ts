import { z } from 'zod';

export const BODY_TYPES = [
  'SUV',
  'Hatch',
  'Sedan',
  'Picape',
  'Premium',
  'Motos',
  'Híbridos',
  'Antigos',
] as const;

export const VEHICLE_STATUSES = ['AVAILABLE', 'RESERVED', 'SOLD'] as const;

const splitList = (value: unknown) => {
  if (Array.isArray(value)) return value.map(String).map((s) => s.trim()).filter(Boolean);
  if (typeof value === 'string') return value.split(',').map((s) => s.trim()).filter(Boolean);
  return [];
};

export const createVehicleSchema = z.object({
  make: z.string().trim().min(1, 'Informe a marca.'),
  model: z.string().trim().min(1, 'Informe o modelo.'),
  year: z.coerce.number().int().min(1950).max(2100),
  price: z.coerce.number().int().nonnegative(),
  mileage: z.coerce.number().int().nonnegative(),
  fuelType: z.string().trim().min(1, 'Informe o combustível.'),
  transmission: z.string().trim().min(1, 'Informe o câmbio.'),
  color: z.string().trim().min(1, 'Informe a cor.'),
  description: z.string().trim().min(1, 'Informe a descrição.'),
  status: z.enum(VEHICLE_STATUSES).optional().default('AVAILABLE'),
  bodyType: z.enum(BODY_TYPES),
  location: z.string().trim().min(1, 'Informe a localização.'),
  highlights: z.preprocess(splitList, z.array(z.string())).optional().default([]),
});

export const updateVehicleSchema = createVehicleSchema.partial();

export type CreateVehicleInput = z.infer<typeof createVehicleSchema>;
export type UpdateVehicleInput = z.infer<typeof updateVehicleSchema>;
