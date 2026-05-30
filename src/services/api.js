import axios from 'axios';
const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api',
    headers: {
        'Content-Type': 'application/json',
    },
});
export const vehicleService = {
    getAll: async () => {
        const response = await api.get('/vehicles');
        return response.data;
    },
    getById: async (id) => {
        const response = await api.get(`/vehicles/${id}`);
        return response.data;
    },
};
export const leadService = {
    submit: async (lead) => {
        const response = await api.post('/leads', lead);
        return response.data;
    },
};
export default api;
//# sourceMappingURL=api.js.map