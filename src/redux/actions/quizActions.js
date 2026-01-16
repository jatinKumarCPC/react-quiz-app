import * as actionTypes from '../constants/actionTypes';
import { submitQuizAnswers } from '../../services/api';

// Mock quiz questions
const mockQuestions = [
  {
    id: 1,
    question: "What is the capital of France?",
    options: ["London", "Berlin", "Paris", "Madrid"],
    correctAnswer: "Paris",
    category: "Geography"
  },
  {
    id: 2,
    question: "Which planet is known as the Red Planet?",
    options: ["Earth", "Mars", "Jupiter", "Saturn"],
    correctAnswer: "Mars",
    category: "Science"
  },
  {
    id: 3,
    question: "What is the largest mammal in the world?",
    options: ["Elephant", "Blue Whale", "Giraffe", "Polar Bear"],
    correctAnswer: "Blue Whale",
    category: "Biology"
  },
  {
    id: 4,
    question: "Who wrote 'Romeo and Juliet'?",
    options: ["Charles Dickens", "William Shakespeare", "Mark Twain", "Jane Austen"],
    correctAnswer: "William Shakespeare",
    category: "Literature"
  },
  {
    id: 5,
    question: "What is the chemical symbol for water?",
    options: ["H2O", "CO2", "O2", "NaCl"],
    correctAnswer: "H2O",
    category: "Chemistry"
  },
  {
    id: 6,
    question: "In which year did World War II end?",
    options: ["1943", "1944", "1945", "1946"],
    correctAnswer: "1945",
    category: "History"
  },
  {
    id: 7,
    question: "What is the fastest land animal?",
    options: ["Lion", "Cheetah", "Leopard", "Horse"],
    correctAnswer: "Cheetah",
    category: "Biology"
  },
  {
    id: 8,
    question: "Which element has the atomic number 1?",
    options: ["Helium", "Hydrogen", "Oxygen", "Carbon"],
    correctAnswer: "Hydrogen",
    category: "Chemistry"
  },
  {
    id: 9,
    question: "What is the largest ocean on Earth?",
    options: ["Atlantic", "Indian", "Arctic", "Pacific"],
    correctAnswer: "Pacific",
    category: "Geography"
  },
  {
    id: 10,
    question: "Who painted the Mona Lisa?",
    options: ["Vincent van Gogh", "Leonardo da Vinci", "Pablo Picasso", "Michelangelo"],
    correctAnswer: "Leonardo da Vinci",
    category: "Art"
  }
];

// Action Creators
export const setQuestions = (questions) => ({
  type: actionTypes.SET_QUESTIONS,
  payload: questions
});

export const setCurrentQuestion = (index) => ({
  type: actionTypes.SET_CURRENT_QUESTION,
  payload: index
});

export const saveAnswer = (questionId, answer) => ({
  type: actionTypes.SAVE_ANSWER,
  payload: { questionId, answer }
});

export const resetQuiz = () => ({
  type: actionTypes.RESET_QUIZ
});

export const updateQuizProgress = (progressData) => ({
  type: actionTypes.UPDATE_QUIZ_PROGRESS,
  payload: progressData
});

// Thunk Actions
export const loadQuizQuestions = () => (dispatch) => {
  dispatch(setQuestions(mockQuestions));
  
  // Load saved answers from localStorage
  const savedAnswers = JSON.parse(localStorage.getItem('quizAnswers') || '{}');
  const savedProgress = JSON.parse(localStorage.getItem('quizProgress') || '{}');
  
  if (Object.keys(savedAnswers).length > 0) {
    Object.entries(savedAnswers).forEach(([questionId, answer]) => {
      dispatch(saveAnswer(parseInt(questionId), answer));
    });
  }
  
  if (savedProgress.currentQuestion) {
    dispatch(setCurrentQuestion(savedProgress.currentQuestion));
  }
};

export const saveAnswerAndProgress = (questionId, answer, currentIndex) => (dispatch) => {
  dispatch(saveAnswer(questionId, answer));
  
  // Save to localStorage
  const savedAnswers = JSON.parse(localStorage.getItem('quizAnswers') || '{}');
  savedAnswers[questionId] = answer;
  localStorage.setItem('quizAnswers', JSON.stringify(savedAnswers));
  
  const progress = { currentQuestion: currentIndex };
  localStorage.setItem('quizProgress', JSON.stringify(progress));
};

export const submitQuiz = () => async (dispatch, getState) => {
  dispatch({ type: actionTypes.SUBMIT_QUIZ_REQUEST });
  
  try {
    const { quiz } = getState();
    const { answers, questions } = quiz;
    
    // Calculate score
    let score = 0;
    questions.forEach(q => {
      if (answers[q.id] === q.correctAnswer) {
        score++;
      }
    });
    
    // Submit to API
    const response = await submitQuizAnswers({
      answers,
      score,
      totalQuestions: questions.length,
      timestamp: new Date().toISOString()
    });
    
    dispatch({
      type: actionTypes.SUBMIT_QUIZ_SUCCESS,
      payload: {
        score,
        totalQuestions: questions.length,
        answers,
        submissionId: response.data.id || Date.now()
      }
    });
    
    // Clear saved answers and progress
    localStorage.removeItem('quizAnswers');
    localStorage.removeItem('quizProgress');
    
    return { success: true, score, total: questions.length };
  } catch (error) {
    const errorMessage = error.response?.data?.message || error.message || 'Quiz submission failed';
    dispatch({
      type: actionTypes.SUBMIT_QUIZ_FAILURE,
      payload: errorMessage
    });
    return { success: false, error: errorMessage };
  }
};