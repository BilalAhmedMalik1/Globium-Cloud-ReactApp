import React from 'react';

const QuizProgress = ({ currentIndex, total }) => {
  const progress = ((currentIndex + 1) / total) * 100;

  return (
    <div
      className="h-full bg-green-500 transition-all duration-300 ease-out"
      style={{ width: `${progress}%` }}
    />
  );
};

export default QuizProgress;