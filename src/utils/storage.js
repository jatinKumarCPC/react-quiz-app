// Token management
export const setToken = (token) => {
  try {
    localStorage.setItem('token', token);
    localStorage.setItem('tokenTimestamp', Date.now().toString());
    return true;
  } catch (error) {
    console.error('Error setting token:', error);
    return false;
  }
};

export const getToken = () => {
  try {
    return localStorage.getItem('token');
  } catch (error) {
    console.error('Error getting token:', error);
    return null;
  }
};

export const removeToken = () => {
  try {
    localStorage.removeItem('token');
    localStorage.removeItem('tokenTimestamp');
    return true;
  } catch (error) {
    console.error('Error removing token:', error);
    return false;
  }
};

export const isTokenExpired = () => {
  try {
    const tokenTimestamp = localStorage.getItem('tokenTimestamp');
    if (!tokenTimestamp) return true;
    
    const tokenAge = Date.now() - parseInt(tokenTimestamp);
    const tenMinutes = 10 * 60 * 1000; // 10 minutes in milliseconds
    
    return tokenAge > tenMinutes;
  } catch (error) {
    console.error('Error checking token expiration:', error);
    return true;
  }
};

// User data management
export const setUser = (user) => {
  try {
    localStorage.setItem('user', JSON.stringify(user));
    return true;
  } catch (error) {
    console.error('Error setting user:', error);
    return false;
  }
};

export const getUser = () => {
  try {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  } catch (error) {
    console.error('Error getting user:', error);
    return null;
  }
};

export const removeUser = () => {
  try {
    localStorage.removeItem('user');
    return true;
  } catch (error) {
    console.error('Error removing user:', error);
    return false;
  }
};

// Session storage utilities
export const setSessionData = (key, value) => {
  try {
    sessionStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error(`Error setting session data for key ${key}:`, error);
    return false;
  }
};

export const getSessionData = (key) => {
  try {
    const data = sessionStorage.getItem(key);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error(`Error getting session data for key ${key}:`, error);
    return null;
  }
};

export const removeSessionData = (key) => {
  try {
    sessionStorage.removeItem(key);
    return true;
  } catch (error) {
    console.error(`Error removing session data for key ${key}:`, error);
    return false;
  }
};

// Clear all storage
export const clearAllStorage = () => {
  try {
    localStorage.clear();
    sessionStorage.clear();
    return true;
  } catch (error) {
    console.error('Error clearing storage:', error);
    return false;
  }
};

// Specific storage for quiz
export const saveQuizProgress = (currentQuestion, answers) => {
  try {
    const quizData = {
      currentQuestion,
      answers,
      savedAt: new Date().toISOString()
    };
    localStorage.setItem('quizProgress', JSON.stringify(quizData));
    return true;
  } catch (error) {
    console.error('Error saving quiz progress:', error);
    return false;
  }
};

export const getQuizProgress = () => {
  try {
    const progress = localStorage.getItem('quizProgress');
    return progress ? JSON.parse(progress) : null;
  } catch (error) {
    console.error('Error getting quiz progress:', error);
    return null;
  }
};

export const clearQuizProgress = () => {
  try {
    localStorage.removeItem('quizProgress');
    localStorage.removeItem('quizAnswers');
    return true;
  } catch (error) {
    console.error('Error clearing quiz progress:', error);
    return false;
  }
};