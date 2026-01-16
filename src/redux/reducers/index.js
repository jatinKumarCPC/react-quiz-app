import { combineReducers } from 'redux';
import authReducer from './authReducer';
import quizReducer from './quizReducer';
import dataReducer from './dataReducer';

const rootReducer = combineReducers({
  auth: authReducer,
  quiz: quizReducer,
  data: dataReducer
});

export default rootReducer;