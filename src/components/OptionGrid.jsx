import React from 'react';

const OptionGrid = ({ options, getOptionClass, showNext, handleAnswer }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
      {options.map((option, index) => (
        <button
              key={index}
              className={getOptionClass(option)}
              onClick={() => !showNext && handleAnswer && handleAnswer(option)}
              disabled={showNext}
            >
              {decodeURIComponent(option)}
            </button>
          ))}
        </div>
  );
};
export default OptionGrid;