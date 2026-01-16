import api from './api';

// Mock user database
const mockUsers = [
  {
    id: 1,
    email: 'admin@example.com',
    password: 'password123',
    name: 'Admin User',
    role: 'admin',
    phone: '+1234567890',
    address: '123 Admin Street',
    createdAt: '2023-01-01T00:00:00.000Z',
    updatedAt: '2023-01-01T00:00:00.000Z'
  },
  {
    id: 2,
    email: 'user@example.com',
    password: 'password123',
    name: 'Test User',
    role: 'user',
    phone: '+0987654321',
    address: '456 User Avenue',
    createdAt: '2023-02-01T00:00:00.000Z',
    updatedAt: '2023-02-01T00:00:00.000Z'
  }
];

export const loginUser = async (credentials) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  const user = mockUsers.find(
    u => u.email === credentials.email && u.password === credentials.password
  );
  
  if (user) {
    // Don't send password back
    const { password, ...userWithoutPassword } = user;
    
    return {
      data: {
        token: 'mock-jwt-token-' + Date.now(),
        user: userWithoutPassword,
        expiresIn: 600 // 10 minutes in seconds
      }
    };
  }
  
  throw new Error('Invalid email or password');
};

export const signupUser = async (userData) => {
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Check if user already exists
  const userExists = mockUsers.some(u => u.email === userData.email);
  
  if (userExists) {
    throw new Error('User with this email already exists');
  }
  
  // Validate required fields
  if (!userData.name || !userData.email || !userData.password) {
    throw new Error('All fields are required');
  }
  
  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(userData.email)) {
    throw new Error('Invalid email format');
  }
  
  // Validate password length
  if (userData.password.length < 6) {
    throw new Error('Password must be at least 6 characters long');
  }
  
  const newUser = {
    id: mockUsers.length + 1,
    ...userData,
    role: 'user',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  
  mockUsers.push(newUser);
  
  // Don't send password back
  const { password, ...userWithoutPassword } = newUser;
  
  return {
    data: {
      message: 'Account created successfully',
      user: userWithoutPassword
    }
  };
};

export const updateProfile = async (userData, token) => {
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Validate token
  if (!token) {
    throw new Error('Authentication required');
  }
  
  // Find user by email
  const userIndex = mockUsers.findIndex(u => u.email === userData.email);
  
  if (userIndex === -1) {
    throw new Error('User not found');
  }
  
  // Update user
  mockUsers[userIndex] = {
    ...mockUsers[userIndex],
    ...userData,
    updatedAt: new Date().toISOString()
  };
  
  const updatedUser = mockUsers[userIndex];
  const { password, ...userWithoutPassword } = updatedUser;
  
  return {
    data: {
      message: 'Profile updated successfully',
      user: userWithoutPassword
    }
  };
};

export const resetPassword = async (email) => {
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Check if user exists
  const userExists = mockUsers.some(u => u.email === email);
  
  if (!userExists) {
    throw new Error('No account found with this email');
  }
  
  // In a real app, you would send an email with reset instructions
  return {
    data: {
      message: 'Password reset instructions have been sent to your email',
      resetToken: 'mock-reset-token-' + Date.now(),
      expiresAt: new Date(Date.now() + 3600000).toISOString() // 1 hour from now
    }
  };
};

export const verifyToken = async (token) => {
  await new Promise(resolve => setTimeout(resolve, 500));
  
  // Mock token verification
  if (token && token.startsWith('mock-jwt-token-')) {
    return { data: { valid: true } };
  }
  
  return { data: { valid: false } };
};