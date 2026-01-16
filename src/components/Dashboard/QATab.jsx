import React, { useState } from 'react';

const QATab = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  
  const faqs = [
    {
      question: "How do I reset my password?",
      answer: "To reset your password, go to the login page and click on 'Forgot Password'. Enter your email address and follow the instructions sent to your email."
    },
    {
      question: "How can I update my profile information?",
      answer: "Click on your profile name in the header and select 'Profile'. You can update your information in the profile modal that appears."
    },
    {
      question: "What do the dashboard metrics represent?",
      answer: "The dashboard shows three main metrics: Active Users (users currently online), Projects (ongoing projects), and Tasks (tasks completed this week)."
    },
    {
      question: "How does the quiz feature work?",
      answer: "The quiz presents questions one at a time. Select your answer and use the Next/Previous buttons to navigate. Your answers are saved automatically."
    },
    {
      question: "Can I export the data from the table?",
      answer: "Currently, the export feature is not implemented. However, you can view and manage data with pagination and filtering options."
    },
    {
      question: "What happens if my session times out?",
      answer: "Your session will automatically log out after 10 minutes of inactivity. You'll be redirected to the login page and will need to log in again."
    }
  ];
  
  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };
  
  return (
    <div>
      <h2>Frequently Asked Questions</h2>
      <p>Find answers to common questions about using the dashboard.</p>
      
      <div className="accordion">
        {faqs.map((faq, index) => (
          <div className="accordion-item" key={index}>
            <div 
              className="accordion-header"
              onClick={() => toggleAccordion(index)}
            >
              <h3 style={{ margin: 0 }}>{faq.question}</h3>
              <i className={`fas fa-chevron-${activeIndex === index ? 'up' : 'down'}`}></i>
            </div>
            {activeIndex === index && (
              <div className="accordion-content">
                <p>{faq.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>
      
      <div className="card" style={{ marginTop: '2rem' }}>
        <h3>Still have questions?</h3>
        <p>If you couldn't find the answer to your question, please contact our support team:</p>
        <ul>
          <li>Email: support@dashboardpro.com</li>
          <li>Phone: 1-800-DASH-PRO</li>
          <li>Live Chat: Available Mon-Fri, 9AM-5PM EST</li>
        </ul>
      </div>
    </div>
  );
};

export default QATab;