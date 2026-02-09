import React from 'react';
import { BookOpen, AlertCircle, Info } from 'lucide-react';

interface Chapter {
  label: string;
  content?: string;
}

interface ContentReaderProps {
  selectedChapter?: Chapter | null;
  error?: boolean;
}

const ContentReader: React.FC<ContentReaderProps> = ({ selectedChapter, error }) => {
    
  if (error) {
    return (
      <div className="flex-1 bg-red-50 border border-red-100 rounded-[2rem] p-12 flex flex-col items-center justify-center text-center">
        <AlertCircle size={48} className="text-red-400 mb-4" />
        <h3 className="text-red-600 text-xl font-bold">שגיאה בטעינת הפרק</h3>
        <p className="text-red-400 mt-2">אנא נסו לבחור את הפרק שנית</p>
      </div>
    );
  }

  // מצב שבו לא נבחר עדיין פרק לצפייה
  if (!selectedChapter) {
    return (
      <div className="flex-1 bg-gray-50 border-2 border-dashed border-gray-200 rounded-[2rem] p-12 flex flex-col items-center justify-center text-center">
        <div className="bg-white p-6 rounded-full shadow-sm mb-4">
          <BookOpen size={40} className="text-gray-300" />
        </div>
        <p className="text-gray-500 font-medium">בחרו "צפייה" ברשימה כדי לקרוא את הפרק</p>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-white border border-gray-100 rounded-[2rem] shadow-sm flex flex-col h-full overflow-hidden">
      {/* כותרת הפרק */}
      <div className="bg-blue-50/50 p-6 border-b border-blue-50 flex justify-between items-center">
        <div className="flex items-center gap-2 text-blue-600">
          <Info size={18} />
          <span className="text-sm font-medium">קריאה מתוך האתר</span>
        </div>
        <h2 className="text-2xl font-black text-gray-800">{selectedChapter.label}</h2>
      </div>

      <div className="p-8 overflow-y-auto text-right leading-loose">
        <div className="max-w-2xl mx-auto">
          <p className="text-2xl text-gray-700 font-serif whitespace-pre-wrap">
            {selectedChapter.content || "טוען תוכן..."}
          </p>
        </div>
      </div>

      {/* הערה בתחתית */}
      <div className="p-4 bg-gray-50 text-center border-t border-gray-100">
        <p className="text-gray-400 text-xs italic">יהי רצון שתפילותינו יתקבלו לרצון</p>
      </div>
    </div>
  );
};

export default ContentReader;