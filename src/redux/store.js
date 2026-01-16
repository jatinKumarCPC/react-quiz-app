import { createStore, applyMiddleware, combineReducers } from 'redux';
import  thunk  from 'redux-thunk';
import authReducer from './reducers/authReducer';
import quizReducer from './reducers/quizReducer';
import dataReducer from './reducers/dataReducer';

// Combine reducers
const rootReducer = combineReducers({
  auth: authReducer,
  quiz: quizReducer,
  data: dataReducer
});

// Load state from localStorage
const loadState = () => {
  try {
    const serializedState = localStorage.getItem('reduxState');
    if (serializedState === null) {
      return undefined;
    }
    
    const parsedState = JSON.parse(serializedState);
    
    // Check if auth token is expired
    const tokenTimestamp = localStorage.getItem('tokenTimestamp');
    if (tokenTimestamp) {
      const tokenAge = Date.now() - parseInt(tokenTimestamp);
      const tenMinutes = 10 * 60 * 1000;
      
      if (tokenAge > tenMinutes) {
        // Clear auth data if token is expired
        parsedState.auth = {
          isAuthenticated: false,
          token: null,
          user: null,
          loading: false,
          error: null,
          success: null
        };
      }
    }
    
    return parsedState;
  } catch (err) {
    console.error('Error loading state:', err);
    return undefined;
  }
};

// Save state to localStorage
const saveState = (state) => {
  try {
    // Don't save loading states
    const stateToSave = {
      ...state,
      auth: {
        ...state.auth,
        loading: false,
        error: null,
        success: null
      },
      quiz: {
        ...state.quiz,
        loading: false,
        error: null
      },
      data: {
        ...state.data,
        loading: false,
        error: null
      }
    };
    
    const serializedState = JSON.stringify(stateToSave);
    localStorage.setItem('reduxState', serializedState);
  } catch (err) {
    console.error('Error saving state:', err);
  }
};

// Load persisted state
const persistedState = loadState();

// Create store with middleware
const store = createStore(
  rootReducer,
  persistedState,
  applyMiddleware(thunk)
);

// Subscribe to store changes
store.subscribe(() => {
  saveState(store.getState());
});

// Export store
export default store;