import React from 'react';
import { Clock } from 'lucide-react';

const TopBar = ({ timer }) => {
  return (
    <div className="flex justify-between items-center mb-6">
      <span className="text-sm text-gray-600 font-medium">
        Entertainment: Board Games
      </span>
      <div className="flex items-center gap-2 text-gray-600">
        <Clock className="w-4 h-4" />
        <span className="text-sm font-mono">{timer || '00:45'}</span>
      </div>
    </div>
  );
};

export default TopBar;