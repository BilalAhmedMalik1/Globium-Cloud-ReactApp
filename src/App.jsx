import React, { useState, useEffect, useMemo, useCallback } from 'react';
import QuizCard from './components/QuizCard';
import questions from './data/questions.json';
import './index.css';

// Utility function to shuffle array (Fisher-Yates algorithm)
const shuffleArray = (array) => {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
};

const App = () => {
  const [shuffledQuestions, setShuffledQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isCorrect, setIsCorrect] = useState(false);
  const [showNext, setShowNext] = useState(false);
  const [timer, setTimer] = useState(45);
  const [isFinished, setIsFinished] = useState(false);

  const currentQuestion = shuffledQuestions[currentIndex];
  const total = shuffledQuestions.length;

  // Calculate scores
  const { score, maxScore } = useMemo(() => {
    const calculatedScore = attempts ? Math.round((correctCount / attempts) * 100) : 0;
    const calculatedMaxScore = Math.round(((correctCount + (total - attempts)) / total) * 100);
    return { score: calculatedScore, maxScore: calculatedMaxScore };
  }, [correctCount, attempts, total]);

  // Initialize quiz questions
  useEffect(() => {
    setShuffledQuestions(shuffleArray(questions));
  }, []);

  // Timer logic
  useEffect(() => {
    if (showNext || isFinished) return;

    const timerId = setTimeout(() => {
      if (timer > 0) {
        setTimer(timer - 1);
      } else {
        handleAnswer(null);
      }
    }, 1000);

    return () => clearTimeout(timerId);
  }, [timer, showNext, isFinished]);

  // Reset timer when question changes
  useEffect(() => {
    if (currentQuestion && !isFinished) {
      setTimer(45);
    }
  }, [currentIndex, isFinished]);

  const handleAnswer = useCallback((option) => {
    if (!currentQuestion) return;
    
    const correct = decodeURIComponent(currentQuestion.correct_answer);
    const selected = option ? decodeURIComponent(option) : '';
    const answerIsCorrect = selected === correct;

    setSelectedOption(selected);
    setIsCorrect(answerIsCorrect);
    setAttempts(prev => prev + 1);
    
    if (answerIsCorrect) {
      setCorrectCount(prev => prev + 1);
    }
    
    setShowNext(true);
  }, [currentQuestion]);

  const handleNext = useCallback(() => {
    if (currentIndex < total - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setIsFinished(true);
    }
    
    setSelectedOption(null);
    setShowNext(false);
  }, [currentIndex, total]);

  const handleRestart = useCallback(() => {
    setShuffledQuestions(shuffleArray(questions));
    setCurrentIndex(0);
    setCorrectCount(0);
    setAttempts(0);
    setSelectedOption(null);
    setIsCorrect(false);
    setShowNext(false);
    setIsFinished(false);
  }, []);

  // Memoize shuffled options for current question
  const shuffledOptions = useMemo(() => {
    if (!currentQuestion) return [];
    
    const allOptions = [
      ...currentQuestion.incorrect_answers, 
      currentQuestion.correct_answer
    ];
    
    return shuffleArray(allOptions);
  }, [currentQuestion]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      {isFinished ? (
        <div className="w-full max-w-2xl mx-auto bg-white rounded-2xl shadow-lg p-10 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Quiz Finished!</h2>
          <p className="text-xl text-gray-700 mb-6">
            You scored {correctCount} out of {total}
          </p>
          <p className="text-lg text-gray-600 mb-6">Final Score: {score}%</p>
          <button
            onClick={handleRestart}
            className="bg-gray-800 hover:bg-gray-900 text-white px-8 py-3 rounded-lg font-medium transition-colors duration-200"
          >
            Restart Quiz
          </button>
        </div>
      ) : currentQuestion ? (
        <QuizCard
          question={currentQuestion}
          options={shuffledOptions}
          currentIndex={currentIndex}
          total={total}
          handleAnswer={handleAnswer}
          handleNext={handleNext}
          showNext={showNext}
          isCorrect={isCorrect}
          selectedOption={selectedOption}
          score={score}
          maxScore={maxScore}
          timer={timer}
        />
      ) : (
        <p className="text-center text-gray-600">Loading...</p>
      )}
    </div>
  );
};

export default App;