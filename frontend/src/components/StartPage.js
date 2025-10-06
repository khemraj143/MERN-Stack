import React from 'react';
import './StartPage.css';

const StartPage = ({ onStart }) => {
  return (
    <div className="start-page">
      <h1>Welcome to the Quiz!</h1>
      <p>Test your knowledge with our fun and challenging quiz.</p>
      <button onClick={onStart}>Start Quiz</button>
    </div>
  );
};

export default StartPage;

