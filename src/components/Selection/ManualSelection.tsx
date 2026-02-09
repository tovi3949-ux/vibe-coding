import React from 'react';
import { toGematria } from '../../hooks/useAppLogic';

interface ManualSelectionProps {
  availablePool: number[];
  onSelect: (id: number) => void;
  onBack: () => void;
}

const ManualSelection: React.FC<ManualSelectionProps> = ({ availablePool, onSelect, onBack }) => {
  return (
    <div className="w-full max-w-lg mx-auto bg-white rounded-[1.5rem] p-2 border-2 border-[#BEE3F8] shadow-xl shadow-blue-50/50 relative">
      {/* שורת הכותרת של הסלקט - */}
      <div className="p-4 flex justify-between items-center text-[#94A3B8] font-['Heebo']">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M6 9l6 6 6-6" />
        </svg>
        <span>...בחרו פרק מהרשימה</span>
      </div>

      {/* רשימת הפרקים הנפתחת - */}
      <div className="max-h-[300px] overflow-y-auto border-t border-gray-50 custom-scrollbar">
        {availablePool.map((id) => (
          <button
            key={id}
            onClick={() => onSelect(id)}
            className="w-full text-right px-6 py-3.5 hover:bg-gray-50 text-gray-700 font-medium 
                       transition-colors border-b border-gray-50 last:border-0 font-['Heebo']"
          >
            פרק {toGematria(id)}'
          </button>
        ))}
      </div>
      
      {/* כפתור ביטול/חזרה עדין */}
      <button 
        onClick={onBack}
        className="absolute -top-12 left-0 text-blue-500 font-bold hover:underline text-sm"
      >
        חזרה להגרלה ←
      </button>
    </div>
  );
};

export default ManualSelection;