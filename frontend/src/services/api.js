import axios from 'axios';

// Make sure baseURL points to backend
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE || 'http://localhost:3000',
  timeout: 5000, // 5 seconds timeout
});

// Wrapper to log errors properly
export const register = async (payload) => {
  try {
    const res = await api.post('/register', payload);
    console.log('✅ Backend Response:', res.data);
    return res;
  } catch (err) {
    if (err.response) {
      // Server responded with a status code outside 2xx
      console.error('Backend Error Response:', err.response.data);
    } else if (err.request) {
      // Request was made but no response
      console.error('No Response from Backend:', err.request);
    } else {
      // Something else
      console.error('Axios Error:', err.message);
    }
    throw err;
  }
};

export default api;
