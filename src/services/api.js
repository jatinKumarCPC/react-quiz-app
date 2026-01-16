import axios from 'axios';

// Create axios instance
const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Clear auth data and redirect to login
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// API functions
export const fetchData = async () => {
  try {
    // Fetch users from JSONPlaceholder
    const response = await api.get('/users');
    
    // Transform data to match  needs
    const transformedData = response.data.map(user => ({
      id: user.id,
      name: user.name,
      email: user.email,
      username: user.username,
      phone: user.phone,
      website: user.website,
      company: user.company.name,
      address: `${user.address.street}, ${user.address.city}`,
      role: user.id % 3 === 0 ? 'Admin' : user.id % 2 === 0 ? 'Editor' : 'User',
      status: user.id % 4 === 0 ? 'Inactive' : 'Active',
      createdAt: new Date(Date.now() - user.id * 86400000).toISOString()
    }));
    
    return transformedData;
  } catch (error) {
    console.error('Error fetching data:', error);
    throw error;
  }
};

export const submitQuizAnswers = async (quizData) => {
  try {
    // Simulate API call to save quiz results
    const response = await api.post('/posts', {
      ...quizData,
      userId: 1, // Mock user ID
      submittedAt: new Date().toISOString()
    });
    
    return response.data;
  } catch (error) {
    console.error('Error submitting quiz:', error);
    
    // Fallback: save to localStorage if API fails
    const savedQuizzes = JSON.parse(localStorage.getItem('quizSubmissions') || '[]');
    savedQuizzes.push({
      ...quizData,
      id: Date.now(),
      savedLocally: true
    });
    localStorage.setItem('quizSubmissions', JSON.stringify(savedQuizzes));
    
    return { id: Date.now(), savedLocally: true };
  }
};

export const saveUserData = async (userData) => {
  try {
    // Simulate API call
    const response = await api.post('/users', userData);
    return response.data;
  } catch (error) {
    console.error('Error saving user data:', error);
    throw error;
  }
};

export const updateUserData = async (id, userData) => {
  try {
    // Simulate API call
    const response = await api.put(`/users/${id}`, userData);
    return response.data;
  } catch (error) {
    console.error('Error updating user data:', error);
    throw error;
  }
};

export const deleteUserData = async (id) => {
  try {
    // Simulate API call
    const response = await api.delete(`/users/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting user data:', error);
    throw error;
  }
};

export default api;