import React from 'react';
import { BookOpen, Eye, CheckCircle2 } from 'lucide-react';

interface ActiveItemData {
  id: string | number;
  label: string;
  shortId: string;
}

interface ActiveItemProps {
  item: ActiveItemData;
  onFinish: (id: string | number) => void;
  onView: (item: ActiveItemData) => void;
  isActive: boolean;
}

const ActiveItem: React.FC<ActiveItemProps> = ({ item, onFinish, onView, isActive }) => (
  <div className={`flex items-center justify-between p-4 mb-3 bg-white rounded-2xl shadow-sm border-2 transition-all ${isActive ? 'border-blue-400' : 'border-gray-50'}`}>
    {/* כפתורי פעולה בצד שמאל */}
    <div className="flex gap-4">
      <button 
        onClick={() => onFinish(item.id)}
        className="flex items-center gap-1 text-green-500 font-medium hover:bg-green-50 p-2 rounded-lg transition-colors"
      >
        <span className="text-sm">סיימתי</span>
        <CheckCircle2 size={18} />
      </button>
      
      <button 
        onClick={() => onView(item)}
        className="flex items-center gap-1 text-blue-500 font-medium hover:bg-blue-50 p-2 rounded-lg transition-colors"
      >
        <span className="text-sm">צפייה</span>
        <Eye size={18} />
      </button>
    </div>

    {/* פרטי הפריט בצד ימין */}
    <div className="flex items-center gap-3">
      <span className="text-gray-700 font-bold">{item.label}</span>
      <div className={`w-10 h-10 flex items-center justify-center rounded-full font-bold text-white ${isActive ? 'bg-blue-500' : 'bg-gray-200 text-gray-600'}`}>
        {item.shortId}
      </div>
    </div>
  </div>
);

interface ActiveListProps {
  activeItems: ActiveItemData[];
  onFinish: (id: string | number) => void;
  onView: (item: ActiveItemData) => void;
  currentlyViewingId?: string | number;
}

const ActiveList: React.FC<ActiveListProps> = ({ activeItems, onFinish, onView, currentlyViewingId }) => {
  return (
    <div className="flex flex-col w-full max-w-md ml-auto text-right">
      {/* כותרת הרשימה עם מונה */}
      <div className="flex items-center justify-end gap-2 mb-4 text-gray-800">
        <span className="bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full text-sm font-bold">
          {activeItems.length}
        </span>
        <h3 className="text-lg font-bold flex items-center gap-2">
          פרקים בקריאה
          <BookOpen size={20} className="text-blue-500" />
        </h3>
      </div>

      {/* רשימת הפריטים או מצב ריק */}
      {activeItems.length > 0 ? (
        <div className="flex flex-col">
          {activeItems.map((item) => (
            <ActiveItem 
              key={item.id} 
              item={item} 
              onFinish={onFinish} 
              onView={onView}
              isActive={currentlyViewingId === item.id}
            />
          ))}
        </div>
      ) : (
        /* מצב ריק כפי שמופיע בדוגמה */
        <div className="flex flex-col items-center justify-center p-12 border-2 border-dashed border-gray-200 rounded-3xl bg-gray-50/50">
          <BookOpen size={48} className="text-gray-300 mb-4" />
          <p className="text-gray-400 font-medium text-center">עדיין לא נבחרו פרקים לקריאה</p>
          <p className="text-gray-300 text-sm mt-1">הגרילו פרק כדי להתחיל</p>
        </div>
      )}
    </div>
  );
};

export default ActiveList;