import axios from 'axios';

// 1. Gateway ka live link (Localhost ko live URL se replace kiya)
const API_BASE_URL = 'https://loadbalancer-1025090824552.europe-west1.run.app';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
    
});

export default api;