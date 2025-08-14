import React from 'react';
import { Star, Clock } from 'lucide-react';
import QuizProgress from './QuizProgress';
import ScoreProgressBar from './ScoreProgressBar';
import TopBar from './TopBar';
import QuestionNumber from './QuestionNumber';
import OptionGrid from './OptionGrid';

const QuizCard = ({
  question,
  options,
  currentIndex,
  total,
  handleAnswer,
  showNext,
  isCorrect,
  selectedOption,
  handleNext,
  score,
  maxScore,
  timer,
}) => {
  const renderStars = () => {
    const difficulty = question?.difficulty?.toLowerCase() || 'medium';
    const stars = {
      easy: 1,
      medium: 2,
      hard: 3,
    }[difficulty] || 2; // Default to medium if difficulty is missing

    return (
      <div className="flex gap-1 mb-4">
        {[...Array(stars)].map((_, i) => (
          <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
        ))}
        {[...Array(3 - stars)].map((_, i) => (
          <Star key={i} className="w-5 h-5 text-gray-300" />
        ))}
      </div>
    );
  };

  const getOptionClass = (option) => {
    if (!showNext) return 'w-full p-4 text-left border-2 border-gray-200 rounded-lg hover:border-gray-300 transition-colors duration-200 bg-white';

    const decoded = decodeURIComponent(option);
    const correct = decodeURIComponent(question?.correct_answer || '');

    if (decoded === correct) return 'w-full p-4 text-left border-2 border-green-500 rounded-lg bg-green-100 text-green-800';
    if (decoded === selectedOption) return 'w-full p-4 text-left border-2 border-red-500 rounded-lg bg-red-100 text-red-800';
    return 'w-full p-4 text-left border-2 border-gray-200 rounded-lg bg-gray-50 text-gray-500';
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden">
      {/* Top Progress Bar */}
      <QuizProgress currentIndex={currentIndex} total={total} />
      <div className="w-full bg-gray-200 h-2">
        <QuizProgress currentIndex={currentIndex} total={total} />
      </div>

      <div className="p-8">
        {/* Top Bar with Category and Timer */}
        <TopBar timer={timer} />

        <QuestionNumber currentIndex={currentIndex} total={total} />
        
        {renderStars()}

        {/* Question Text */}
        <h3 className="text-lg text-gray-800 mb-8 leading-relaxed select-none">
          {question ? decodeURIComponent(question.question) : 'At the start of a standard game of the Monopoly, if you throw a double six, which square would you land on?'}
        </h3>

        {/* Options Grid */}
        <div>
          <OptionGrid options={options} getOptionClass={getOptionClass} showNext={showNext} handleAnswer={handleAnswer} />
        </div>

        <div className="text-center mb-8">
          {showNext && (
            <h3 className={`text-2xl font-bold mb-6 ${isCorrect ? 'text-green-600' : 'text-red-600'}`}>
              {isCorrect ? 'Correct!' : 'Wrong!'}
            </h3>
          )}
          
          <button
            className={`${
              showNext 
                ? 'bg-gray-800 hover:bg-gray-900 cursor-pointer' 
                : 'bg-gray-400 cursor-not-allowed'
            } text-white px-8 py-3 rounded-lg font-medium transition-colors duration-200 mb-9 mt-9`}
            onClick={showNext ? handleNext : undefined}
            disabled={!showNext}
          >
            Next Question
          </button>
        </div>

        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-gray-600">Score: {score || 0}%</span>
          <span className="text-sm text-gray-600">Max Score: {maxScore || 0}%</span>
        </div>

        {/* Score Progress Bar */}
        <div>
          <ScoreProgressBar score={score} maxScore={maxScore} />
        </div>
      </div>
    </div>
  );
};

export default QuizCard;