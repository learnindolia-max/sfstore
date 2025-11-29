const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export const apiConfig = {
    baseURL: API_URL,
    endpoints: {
        auth: {
            register: '/api/auth/register',
            login: '/api/auth/login',
            verify: '/api/auth/verify'
        },
        payment: {
            createOrder: '/api/payment/create-order',
            verify: '/api/payment/verify'
        },
        orders: {
            create: '/api/orders',
            getAll: '/api/orders',
            getById: (id) => `/api/orders/${id}`
        }
    }
};

export default apiConfig;
