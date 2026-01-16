import * as actionTypes from '../constants/actionTypes';

const initialState = {
  questions: [],
  currentQuestion: 0,
  answers: {},
  submitted: false,
  loading: false,
  error: null,
  score: 0,
  totalQuestions: 0,
  progress: {
    answered: 0,
    unanswered: 0,
    percentage: 0
  }
};

const quizReducer = (state = initialState, action) => {
  switch (action.type) {
    case actionTypes.SET_QUESTIONS:
      return {
        ...state,
        questions: action.payload,
        totalQuestions: action.payload.length,
        progress: {
          answered: 0,
          unanswered: action.payload.length,
          percentage: 0
        }
      };
      
    case actionTypes.SET_CURRENT_QUESTION:
      return {
        ...state,
        currentQuestion: action.payload
      };
      
    case actionTypes.SAVE_ANSWER:
      const newAnswers = {
        ...state.answers,
        [action.payload.questionId]: action.payload.answer
      };
      
      const answeredCount = Object.keys(newAnswers).length;
      const totalCount = state.questions.length;
      
      return {
        ...state,
        answers: newAnswers,
        progress: {
          answered: answeredCount,
          unanswered: totalCount - answeredCount,
          percentage: Math.round((answeredCount / totalCount) * 100)
        }
      };
      
    case actionTypes.SUBMIT_QUIZ_REQUEST:
      return {
        ...state,
        loading: true,
        error: null
      };
      
    case actionTypes.SUBMIT_QUIZ_SUCCESS:
      return {
        ...state,
        loading: false,
        submitted: true,
        score: action.payload.score,
        totalQuestions: action.payload.totalQuestions
      };
      
    case actionTypes.SUBMIT_QUIZ_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload
      };
      
    case actionTypes.RESET_QUIZ:
      return {
        ...initialState
      };
      
    case actionTypes.UPDATE_QUIZ_PROGRESS:
      return {
        ...state,
        progress: {
          ...state.progress,
          ...action.payload
        }
      };
      
    default:
      return state;
  }
};

export default quizReducer;