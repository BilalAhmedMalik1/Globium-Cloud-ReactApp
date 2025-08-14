import React from 'react';

const QuestionNumber = ({ currentIndex, total }) => {
  return (
    <div className="flex justify-between items-center mb-4">
      <h2 className="text-3xl font-bold text-gray-900">
        Question {(currentIndex || 0) + 1} of {total || 20}
      </h2>
    </div>
  );
};
export default QuestionNumber;