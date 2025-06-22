import axios from 'axios';

const instance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

instance.interceptors.request.use(config => {
  const token = localStorage.getItem('fashionaryToken');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const createPortfolio = async (portfolioTitle, portfolioDescription, imageUrls) => {
  await axios.post('http://localhost:5000/api/portfolio', {
    title: portfolioTitle,
    description: portfolioDescription,
    images: imageUrls
  }, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('fashionaryToken')}`
    }
  });
};

export default instance;