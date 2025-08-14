import React from 'react';

const ScoreProgressBar = ({ score, maxScore }) => {
  // Safeguard against invalid percentages
  const clampedScore = Math.min(100, Math.max(0, score));
  const clampedMax = Math.min(100, Math.max(clampedScore, maxScore));
  
  return (
    <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
      <div className="flex h-full">
        {/* Current Score (Green) */}
        <div 
          className="bg-green-400 h-full"
          style={{ width: `${clampedScore}%` }}
        />
        
        {/* Potential Score Range (Yellow) */}
        <div 
          className="bg-yellow-400 h-full"
          style={{ width: `${clampedMax - clampedScore}%` }}
        />
        
        {/* Unreachable Score (Gray) */}
        <div 
          className="bg-gray-300 h-full"
          style={{ width: `${100 - clampedMax}%` }}
        />
      </div>
    </div>
  );
};

export default ScoreProgressBar;