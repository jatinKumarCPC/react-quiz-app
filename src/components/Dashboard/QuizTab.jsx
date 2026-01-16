import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { 
  loadQuizQuestions, 
  setCurrentQuestion, 
  saveAnswerAndProgress, 
  submitQuiz,
  resetQuiz 
} from '../../redux/actions/quizActions';

const QuizTab = () => {
  const dispatch = useDispatch();
  const { questions, currentQuestion, answers, submitted, loading, score, totalQuestions, progress } = useSelector(state => state.quiz);
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [quizStarted, setQuizStarted] = useState(false);
  
  useEffect(() => {
    if (!quizStarted) {
      dispatch(loadQuizQuestions());
      setQuizStarted(true);
    }
  }, [dispatch, quizStarted]);
  
  const handleOptionSelect = (option) => {
    const questionId = questions[currentQuestion]?.id;
    if (questionId) {
      dispatch(saveAnswerAndProgress(questionId, option, currentQuestion));
    }
  };
  
  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      dispatch(setCurrentQuestion(currentQuestion + 1));
    }
  };
  
  const handlePrevious = () => {
    if (currentQuestion > 0) {
      dispatch(setCurrentQuestion(currentQuestion - 1));
    }
  };
  
  const handleSubmit = async () => {
    setIsSubmitting(true);
    await dispatch(submitQuiz());
    setIsSubmitting(false);
  };
  
  const handleRestart = () => {
    dispatch(resetQuiz());
    setQuizStarted(false);
  };
  
  if (submitted) {
    const answered = Object.keys(answers).length;
    const unanswered = questions.length - answered;
    
    return (
      <div className="quiz-container">
        <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
          <h2>Quiz Submitted Successfully!</h2>
          <div style={{ fontSize: '4rem', color: '#28a745', margin: '2rem 0' }}>
            <i className="fas fa-check-circle"></i>
          </div>
          <h3>Your Results</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', margin: '2rem 0' }}>
            <div className="card">
              <h4>Total Questions</h4>
              <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{questions.length}</div>
            </div>
            <div className="card">
              <h4>Answered</h4>
              <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#28a745' }}>{answered}</div>
            </div>
            <div className="card">
              <h4>Unanswered</h4>
              <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#dc3545' }}>{unanswered}</div>
            </div>
          </div>
          <p style={{ fontSize: '1.2rem', margin: '1rem 0' }}>
            <strong>Score:</strong> {score} out of {questions.length} 
            ({Math.round((score / questions.length) * 100)}%)
          </p>
          <button 
            onClick={handleRestart} 
            className="btn btn-primary"
            style={{ marginTop: '1rem' }}
          >
            <i className="fas fa-redo"></i> Take Quiz Again
          </button>
        </div>
      </div>
    );
  }
  
  if (questions.length === 0) {
    return (
      <div className="quiz-container">
        <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
          <h2>Loading Quiz...</h2>
          <p>Please wait while we load the quiz questions.</p>
        </div>
      </div>
    );
  }
  
  const currentQ = questions[currentQuestion];
  const progressPercentage = ((currentQuestion + 1) / questions.length) * 100;
  
  return (
    <div className="quiz-container">
      <h2>Knowledge Quiz</h2>
      <p>Test your knowledge with this interactive quiz. Answer all 10 questions.</p>
      
      <div className="quiz-progress">
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
          <span>Question {currentQuestion + 1} of {questions.length}</span>
          <span>{progress.answered} answered ({progress.percentage}%)</span>
        </div>
        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
      </div>
      
      <div className="quiz-question">
        <h3>{currentQ.question}</h3>
        <p><small>Category: {currentQ.category}</small></p>
        
        <div className="quiz-options">
          {currentQ.options.map((option, index) => (
            <div
              key={index}
              className={`quiz-option ${answers[currentQ.id] === option ? 'selected' : ''}`}
              onClick={() => handleOptionSelect(option)}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{
                  width: '20px',
                  height: '20px',
                  borderRadius: '50%',
                  border: '2px solid #667eea',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {answers[currentQ.id] === option && (
                    <div style={{
                      width: '10px',
                      height: '10px',
                      borderRadius: '50%',
                      background: '#667eea'
                    }}></div>
                  )}
                </div>
                {option}
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <button
          onClick={handlePrevious}
          disabled={currentQuestion === 0}
          className="btn btn-secondary"
        >
          <i className="fas fa-arrow-left"></i> Previous
        </button>
        
        {currentQuestion === questions.length - 1 ? (
          <button
            onClick={handleSubmit}
            disabled={isSubmitting || loading}
            className="btn btn-success"
          >
            {isSubmitting ? 'Submitting...' : 'Submit Quiz'}
            <i className="fas fa-paper-plane"></i>
          </button>
        ) : (
          <button
            onClick={handleNext}
            className="btn btn-primary"
          >
            Next <i className="fas fa-arrow-right"></i>
          </button>
        )}
      </div>
      
      <div className="card" style={{ marginTop: '2rem' }}>
        <h4>Quiz Instructions:</h4>
        <ul style={{ paddingLeft: '1.5rem', marginTop: '0.5rem' }}>
          <li>Select an answer by clicking on the option</li>
          <li>Use Previous/Next buttons to navigate</li>
          <li>Your answers are saved automatically</li>
          <li>You can change your answer anytime before submission</li>
          <li>Click "Submit Quiz" on the last question to finish</li>
        </ul>
      </div>
    </div>
  );
};

export default QuizTab;