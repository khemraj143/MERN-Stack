import React, { useState } from 'react';
import StartPage from './components/StartPage';
import QuizView from './components/QuizView';
import ResultPage from './components/ResultPage';
import './App.css';

function App() {
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);
  const [result, setResult] = useState(null);

  const handleStart = () => {
    setQuizStarted(true);
    setQuizFinished(false);
    setResult(null);
  };

  const handleFinish = (data) => {
    setResult(data);
    setQuizFinished(true);
  };

  const handleRestart = () => {
    setQuizStarted(false);
    setQuizFinished(false);
    setResult(null);
  };

  return (
    <div className="App">
      {!quizStarted ? (
        <StartPage onStart={handleStart} />
      ) : !quizFinished ? (
        <QuizView onFinish={handleFinish} />
      ) : (
        <ResultPage result={result} onRestart={handleRestart} />
      )}
    </div>
  );
}

export default App;

