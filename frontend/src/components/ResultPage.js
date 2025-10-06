import React, { useState, useEffect } from 'react';
import './ResultPage.css';

const ResultPage = ({ result, onRestart }) => {
    const [questions, setQuestions] = useState([]);

    useEffect(() => {
        // Fetch questions to display along with the results
        fetch('http://localhost:3001/questions')
            .then(response => response.json())
            .then(data => setQuestions(data))
            .catch(error => console.error('Error fetching questions:', error));
    }, []);

    if (!result) {
        return <div>Loading results...</div>;
    }

    return (
        <div className="result-page">
            <h1>Quiz Results</h1>
            <h2 className="score">Your score: {result.score} / {result.total}</h2>
            <div className="results-container">
                {questions.map(question => {
                    const questionResult = result.results[question.id];
                    const isCorrect = questionResult.correct;
                    return (
                        <div key={question.id} className={`question-result ${isCorrect ? 'correct' : 'incorrect'}`}>
                            <h3>{question.text}</h3>
                            <ul>
                                {question.options.map((option, index) => (
                                    <li key={index} className={questionResult.correctOption === index ? 'correct-option' : ''}>
                                        {option}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    );
                })}
            </div>
            <button onClick={onRestart}>Restart Quiz</button>
        </div>
    );
};

export default ResultPage;

