import axios from 'axios';

export type VehicleStatus = 'AVAILABLE' | 'RESERVED' | 'SOLD';

export type BodyType =
  | 'SUV'
  | 'Hatch'
  | 'Sedan'
  | 'Picape'
  | 'Premium'
  | 'Motos'
  | 'Híbridos'
  | 'Antigos';

export const BODY_TYPES: BodyType[] = [
  'SUV',
  'Hatch',
  'Sedan',
  'Picape',
  'Premium',
  'Motos',
  'Híbridos',
  'Antigos',
];

export interface Vehicle {
  id: string;
  make: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  fuelType: string;
  transmission: string;
  color: string;
  description: string;
  images: string[];
  status: VehicleStatus;
  bodyType: BodyType;
  location: string;
  highlights: string[];
  createdAt?: string;
  updatedAt?: string;
}

export interface VehicleFormInput {
  make: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  fuelType: string;
  transmission: string;
  color: string;
  description: string;
  status: VehicleStatus;
  bodyType: BodyType;
  location: string;
  highlights: string[];
  images: File[];
}

export interface Lead {
  name: string;
  phone: string;
  vehicleId?: string;
  origin?: string;
}

export interface LeadResponse {
  whatsappLink: string | null;
  message?: string;
}

const baseURL = import.meta.env.VITE_API_BASE_URL || '/api';

const api = axios.create({ baseURL });

const buildVehicleFormData = (input: Partial<VehicleFormInput>) => {
  const formData = new FormData();
  const { images, highlights, ...rest } = input;

  Object.entries(rest).forEach(([key, value]) => {
    if (value !== undefined && value !== null) formData.append(key, String(value));
  });

  if (highlights) formData.append('highlights', highlights.join(','));
  if (images?.length) images.forEach((file) => formData.append('images', file));

  return formData;
};

export const vehicleService = {
  getAll: async (params?: Record<string, string | number | undefined>) => {
    const { data } = await api.get<Vehicle[]>('/vehicles', { params });
    return data;
  },
  getById: async (id: string) => {
    const { data } = await api.get<Vehicle>(`/vehicles/${id}`);
    return data;
  },
  create: async (input: VehicleFormInput) => {
    const { data } = await api.post<Vehicle>('/vehicles', buildVehicleFormData(input));
    return data;
  },
  update: async (id: string, input: Partial<VehicleFormInput>) => {
    const { data } = await api.put<Vehicle>(`/vehicles/${id}`, buildVehicleFormData(input));
    return data;
  },
  remove: async (id: string) => {
    await api.delete(`/vehicles/${id}`);
  },
};

export const leadService = {
  submit: async (lead: Lead) => {
    const { data } = await api.post<LeadResponse>('/leads', lead);
    return data;
  },
};
