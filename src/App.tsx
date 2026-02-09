import React, { useState } from 'react'; // הוספת useState
import { useAppLogic } from './hooks/useAppLogic.ts';
import HeaderStats from './components/Layout/HeaderStats.tsx';
import SelectionPanel from './components/Selection/SelectionPanel.tsx';
import ActionButtons from './components/Selection/ActionButtons.tsx';
import ActiveList from './components/Progress/ActiveList.tsx';
import ContentReader from './components/Viewer/ContentReader.tsx';
import ManualSelection from './components/Selection/ManualSelection.tsx'; // ייבוא הרכיב החדש
import type { AppItem } from './types.ts';
function App() {
  // State חדש לניהול התצוגה של בחירה ידנית
  const [isManualMode, setIsManualMode] = useState(false);

  const {
    stats,
    activeItems,
    currentlyDrawn,
    viewingItem,
    drawRandomItem,
    acceptDrawnItem,
    setCurrentlyDrawn,
    finishItem,
    setViewingItem,
    selectItemManually,
    availablePool
  } = useAppLogic();

  // פונקציה לטיפול בבחירה ידנית וסגירת התפריט
  const handleManualSelect = (id: number) => {
    selectItemManually(id);
    setIsManualMode(false);
  };

  return (
    <div className="min-h-screen bg-[#FFFCF8] pb-20 font-sans text-right" dir="rtl">
      {/* כותרת האתר */}
      {/* הדר מעודכן - דיוק מקסימלי לפי הדרישות */}
      <header className="w-full bg-[#FFFCF8]/80 backdrop-blur-sm border-b border-gray-100/50 py-6 mb-8">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-center gap-4">

          {/* בלוק הטקסט: כותרת ותת כותרת */}
          <div className="flex flex-col items-end">
            <h1 className="text-[40px] font-[900] leading-none tracking-tight py-1
                     bg-gradient-to-l from-[#A16207] via-[#D97706] to-[#EA8B00] 
                     bg-clip-text text-transparent font-['Arial']">
              תהילים ביחד
            </h1>
            <div className="flex items-center gap-1.5 mt-1">
              <span className="text-gray-400 text-sm font-medium font-['Heebo']">הגרלת פרקי תהילים</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-[#A16207]/60">
                <path d="M12 3L14.5 9H21L16 14L18.5 21L12 17L5.5 21L8 14L3 9H9.5L12 3Z" fill="currentColor" />
              </svg>
            </div>
          </div>

          {/* האייקון הכתום עם הספר הפתוח */}
          <div className="bg-[#FFB800] p-3.5 rounded-[1.25rem] shadow-lg shadow-orange-100 flex items-center justify-center">
            <svg
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
              <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
            </svg>
          </div>

        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 flex flex-col gap-8">

        {/* חלק עליון: כרטיסי סטטוס */}
        <HeaderStats stats={stats} />

        {/* חלק מרכזי: בחירה ידנית, פאנל הגרלה או אישור הגרלה */}
          <div className="transition-all duration-300">
          {!currentlyDrawn ? (
            <SelectionPanel
              onRandomize={drawRandomItem}
              onManualSelect={selectItemManually}
              availablePool={availablePool}
            />
          ) : (
            <ActionButtons
              selectedChapter={currentlyDrawn}
              onAccept={acceptDrawnItem}
              onReshuffle={drawRandomItem} // כפתור "הגרילו פרק אחר" -
            />
          )}
        </div>
        {/* חלק תחתון: רשימת פעילים ותצוגת תוכן */}
        <div className="flex flex-col lg:flex-row gap-8 items-start">

          {/* צד שמאל: קורא התוכן */}
          <div className="w-full lg:flex-1 h-[600px]">
            <ContentReader
              selectedChapter={viewingItem}
            />
          </div>

          {/* צד ימין: רשימת הפרקים שבקריאה */}
          <div className="w-full lg:w-[400px]">
            <ActiveList
              activeItems={activeItems}
              onFinish={finishItem}
              onView={(item) => setViewingItem(item as AppItem)}
              currentlyViewingId={viewingItem?.id}
            />
          </div>

        </div>
      </main>

      {/* פוטר */}
      <footer className="mt-20 text-center text-gray-400 text-sm">
        <p>יהי רצון שתפילותינו יתקבלו לרצון</p>
      </footer>
    </div>
  );
}

export default App;