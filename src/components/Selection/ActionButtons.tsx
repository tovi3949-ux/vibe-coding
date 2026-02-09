import React from 'react';
import { Check, RotateCcw } from 'lucide-react';
import { AppItem } from '../../types';

interface ActionButtonsProps {
  selectedChapter: AppItem;
  onAccept: () => void;
  onReshuffle: () => void;
}

const ActionButtons: React.FC<ActionButtonsProps> = ({ selectedChapter, onAccept, onReshuffle }) => {
  return (
    <div className="bg-[#FFFDF5] rounded-[2.5rem] p-10 border border-orange-100/50 shadow-sm text-center flex flex-col items-center">
      {/* תווית עליונה */}
      <div className="inline-flex items-center gap-1.5 bg-[#FEF3C7] text-[#A16207] px-4 py-1 rounded-full text-xs font-bold mb-6 tracking-wide">
        <span>✨</span> הגרלת פרקים
      </div>

      <p className="text-gray-400 mb-4 font-medium font-['Heebo']">הפרק שהוגרל:</p>

      {/* תיבת הפרק המרכזית - */}
      <div className="w-full max-w-sm border-2 border-[#FEF3C7] rounded-[1.5rem] py-6 mb-8 bg-white">
        <h2 className="text-5xl font-[900] text-[#EA8B00] font-['Heebo']">
          פרק {selectedChapter.shortId}
        </h2>
      </div>

      {/* כפתורי פעולה - */}
      <div className="flex flex-col md:flex-row-reverse items-center gap-4 w-full justify-center">
        <button 
          onClick={onAccept}
          className="bg-[#10B981] hover:bg-[#059669] text-white font-bold py-4 px-10 rounded-[1.25rem] 
                     flex items-center gap-2 shadow-lg shadow-green-100 transition-all active:scale-95 w-full md:w-auto justify-center"
        >
          אני לוקח את הפרק <Check size={20} />
        </button>

        <button 
          onClick={onReshuffle}
          className="bg-white text-gray-700 font-bold py-4 px-10 rounded-[1.25rem] border-2 
                     border-gray-100 flex items-center gap-2 hover:bg-gray-50 transition-all w-full md:w-auto justify-center"
        >
          הגרילו פרק אחר <RotateCcw size={18} />
        </button>
      </div>
    </div>
  );
};

export default ActionButtons;