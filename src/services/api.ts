import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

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
  status: 'AVAILABLE' | 'SOLD' | 'RESERVED';
}

export interface Lead {
  name: string;
  phone: string;
  vehicleId: string;
  origin: string;
}

export const vehicleService = {
  getAll: async () => {
    const response = await api.get<Vehicle[]>('/vehicles');
    return response.data;
  },
  getById: async (id: string) => {
    const response = await api.get<Vehicle>(`/vehicles/${id}`);
    return response.data;
  },
};

export const leadService = {
  submit: async (lead: Lead) => {
    const response = await api.post<{ whatsappLink: string }>('/leads', lead);
    return response.data;
  },
};

export default api;
