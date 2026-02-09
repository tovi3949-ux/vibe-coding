import React from 'react';
import { Trophy, Shuffle, CheckCircle, BookOpen } from 'lucide-react';
import { AppStats } from '../../types';

export const HeaderStats: React.FC<{ stats: AppStats }> = ({ stats }) => {
  const cards = [
    { label: 'ספרים שהושלמו', value: stats.booksCompleted, icon: Trophy, color: 'text-purple-500', bg: 'bg-purple-50' },
    { label: 'נשארו להגרלה', value: stats.remainingToDraw, icon: Shuffle, color: 'text-orange-500', bg: 'bg-orange-50' },
    { label: 'פרקים שנקראו', value: `${stats.chaptersRead} מתוך ${stats.totalChapters}`, icon: CheckCircle, color: 'text-green-500', bg: 'bg-green-50' },
    { label: 'פרקים בקריאה', value: stats.chaptersInProgress, icon: BookOpen, color: 'text-blue-500', bg: 'bg-blue-50' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      {cards.map((card, i) => (
        <div key={i} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-center justify-between">
          <div className="text-right">
            <p className="text-gray-400 text-sm font-medium">{card.label}</p>
            <p className="text-2xl font-black text-gray-800">{card.value}</p>
          </div>
          <div className={`${card.bg} p-3 rounded-2xl`}>
            <card.icon className={card.color} size={24} />
          </div>
        </div>
      ))}
    </div>
  );
};

export default HeaderStats;