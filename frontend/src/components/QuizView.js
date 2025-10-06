import React, { useState, useEffect } from 'react';
import './QuizView.css';

const QuizView = ({ onFinish }) => {
    const [questions, setQuestions] = useState([]);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [answers, setAnswers] = useState({});
    const [timer, setTimer] = useState(300); // 5 minutes in seconds

    useEffect(() => {
        fetch('http://localhost:3001/questions')
            .then(response => response.json())
            .then(data => setQuestions(data))
            .catch(error => console.error('Error fetching questions:', error));
    }, []);

    useEffect(() => {
        if (timer > 0) {
            const interval = setInterval(() => {
                setTimer(prevTimer => prevTimer - 1);
            }, 1000);
            return () => clearInterval(interval);
        } else {
            handleSubmit();
        }
    }, [timer]);

    const handleOptionChange = (questionId, optionIndex) => {
        setAnswers(prevAnswers => ({
            ...prevAnswers,
            [questionId]: optionIndex
        }));
    };

    const handleNext = () => {
        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex(prevIndex => prevIndex + 1);
        }
    };

    const handlePrevious = () => {
        if (currentQuestionIndex > 0) {
            setCurrentQuestionIndex(prevIndex => prevIndex - 1);
        }
    };

    const handleSubmit = () => {
        fetch('http://localhost:3001/submit', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ answers }),
        })
        .then(response => response.json())
        .then(data => {
            onFinish(data);
        })
        .catch(error => console.error('Error submitting answers:', error));
    };

    if (questions.length === 0) {
        return <div>Loading...</div>;
    }

    const currentQuestion = questions[currentQuestionIndex];

    return (
        <div className="quiz-view">
            <div className="timer">Time Remaining: {Math.floor(timer / 60)}:{('0' + timer % 60).slice(-2)}</div>
            <div className="question-container">
                <h2>{currentQuestion.text}</h2>
                <form className="options-form">
                    {currentQuestion.options.map((option, index) => (
                        <label key={index} className="option-label">
                            <input
                                type="radio"
                                name={`question-${currentQuestion.id}`}
                                value={index}
                                checked={answers[currentQuestion.id] === index}
                                onChange={() => handleOptionChange(currentQuestion.id, index)}
                            />
                            {option}
                        </label>
                    ))}
                </form>
            </div>
            <div className="navigation-buttons">
                <button onClick={handlePrevious} disabled={currentQuestionIndex === 0}>Previous</button>
                {currentQuestionIndex < questions.length - 1 ? (
                    <button onClick={handleNext}>Next</button>
                ) : (
                    <button onClick={handleSubmit}>Submit</button>
                )}
            </div>
        </div>
    );
};

export default QuizView;

