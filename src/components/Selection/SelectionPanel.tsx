import React, { useState } from 'react';
import { Shuffle, List, ChevronDown } from 'lucide-react';
import { toGematria } from '../../hooks/useAppLogic';

interface SelectionPanelProps {
  onRandomize: () => void;
  onManualSelect: (id: number) => void;
  availablePool: number[];
}

const SelectionPanel: React.FC<SelectionPanelProps> = ({ onRandomize, onManualSelect, availablePool }) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-[#FFFDF5] rounded-[2.5rem] p-10 border border-orange-100/50 shadow-sm text-center transition-all duration-300 ease-in-out">
      
      {/* תגית עליונה */}
      <div className="inline-flex items-center gap-1.5 bg-[#FEF3C7] text-[#A16207] px-4 py-1 rounded-full text-xs font-bold mb-6 tracking-wide">
        <span>✨</span> הגרלת פרקים
      </div>
      
      <p className="text-gray-500 mb-8 font-medium font-['Heebo']">
        לחצו להגרלת פרק תהילים אקראי או בחרו פרק מסוים
      </p>

      {/* כפתורי הפעולה - עטופים במיכל יחסי לדרוג דאון מוחלט */}
      <div className="relative">
        <div className="flex flex-col md:flex-row-reverse items-center justify-center gap-4 mb-2">
          <button 
            onClick={onRandomize} 
            className="bg-[#EA8B00] hover:bg-[#D17A00] text-white font-bold py-4 px-10 rounded-[1.25rem] 
                       flex items-center gap-2 shadow-lg shadow-orange-200 transition-all active:scale-95 w-full md:w-auto justify-center"
          >
            <Shuffle size={20} /> הגרילו פרק
          </button>

          <button 
            onClick={() => setShowDropdown(!showDropdown)} 
            className={`font-bold py-4 px-10 rounded-[1.25rem] border-2 flex items-center gap-2 transition-all w-full md:w-auto justify-center
              ${showDropdown 
                ? 'bg-blue-50 border-[#0066A2] text-[#0066A2]' 
                : 'bg-white border-[#BEE3F8] text-[#0066A2] hover:bg-blue-50'}`}
          >
            <List size={20} /> בחרו פרק מסוים
          </button>
        </div>

        {/* Select Container - גדל כשלוחצים אבל הדרופדאון יוצא ממנו */}
        {showDropdown && (
          <div className="mt-6 w-full max-w-md mx-auto relative">
            {/* תבת הסלקט הסגורה/פתוחה */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="w-full bg-white rounded-[1.25rem] border-2 border-[#BEE3F8] p-4 flex justify-between items-center text-gray-400 hover:bg-blue-50 transition-colors"
            >
              <ChevronDown size={20} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
              <span className="font-['Heebo'] text-sm">...בחרו פרק מהרשימה</span>
            </button>

            {/* רשימה נפתחת (Dropdown) */}
            {isOpen && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-[1.25rem] border-2 border-[#BEE3F8] shadow-xl overflow-hidden animate-in fade-in slide-in-from-top-2 duration-300 z-50">
                <div className="max-h-64 overflow-y-auto custom-scrollbar">
                  {availablePool.length > 0 ? (
                    availablePool.map((id) => (
                      <button
                        key={id}
                        onClick={() => {
                          onManualSelect(id);
                          setShowDropdown(false);
                          setIsOpen(false);
                        }}
                        className="w-full text-right px-6 py-3.5 hover:bg-blue-50 text-gray-700 font-medium 
                                   transition-colors border-b border-gray-50 last:border-0 font-['Heebo']"
                      >
                        פרק {toGematria(id)}'
                      </button>
                    ))
                  ) : (
                    <div className="p-4 text-gray-400 text-sm">אין פרקים זמינים</div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
export default SelectionPanel;