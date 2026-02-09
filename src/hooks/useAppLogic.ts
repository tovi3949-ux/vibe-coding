import { useState, useMemo } from 'react';
import appDataJson from '../assets/data/appData.json';

const appData: Record<string, string> = appDataJson;
import { AppItem, AppStats } from '../types';

// פונקציית עזר להמרת מספר לאותיות עבריות (גימטריה)
export const toGematria = (num: number): string => {
  if (num === 15) return 'טו';
  if (num === 16) return 'טז';
  const units = ['', 'א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ז', 'ח', 'ט'];
  const tens = ['', 'י', 'כ', 'ל', 'מ', 'נ', 'ס', 'ע', 'פ', 'צ'];
  const hundreds = ['', 'ק', 'ר', 'ש', 'ת'];
  
  let res = hundreds[Math.floor(num / 100)];
  res += tens[Math.floor((num % 100) / 10)];
  res += units[num % 10];
  return res;
};

export const useAppLogic = () => {
  const [availablePool, setAvailablePool] = useState<number[]>(
    Array.from({ length: 150 }, (_, i) => i + 1)
  );
  const [activeItems, setActiveItems] = useState<AppItem[]>([]);
  const [completedCount, setCompletedCount] = useState(0);
  const [booksCompleted, setBooksCompleted] = useState(0);
  const [currentlyDrawn, setCurrentlyDrawn] = useState<AppItem | null>(null);
  const [viewingItem, setViewingItem] = useState<AppItem | null>(null);

  const stats = useMemo<AppStats>(() => ({
    booksCompleted,
    remainingToDraw: availablePool.length,
    chaptersRead: completedCount,
    totalChapters: 150,
    chaptersInProgress: activeItems.length
  }), [booksCompleted, availablePool, completedCount, activeItems]);

  const drawRandomItem = () => {
    if (availablePool.length === 0) return;
    const randomIndex = Math.floor(Math.random() * availablePool.length);
    const id = availablePool[randomIndex];
    const data = appData[id.toString()];
    setCurrentlyDrawn({
      id,
      shortId: toGematria(id),
      label: `פרק ${toGematria(id)}`,
      content: data || ""
    });
  };

  const acceptDrawnItem = () => {
    if (!currentlyDrawn) return;
    setActiveItems(prev => [currentlyDrawn, ...prev]);
    setAvailablePool(prev => prev.filter(id => id !== currentlyDrawn.id));
    setCurrentlyDrawn(null);
  };

  const selectItemManually = (id: number) => {
    const data = appData[id];
    const newItem = {
      id,
      shortId: toGematria(id),
      label: `פרק ${toGematria(id)}`,
      content: data || ""
    };
    setActiveItems(prev => [newItem, ...prev]);
    setAvailablePool(prev => prev.filter(p => p !== id));
  };

  const finishItem = (id: number|string) => {
    setActiveItems(prev => prev.filter(item => item.id !== id));
    setCompletedCount(prev => prev + 1);
    if (viewingItem?.id === id) setViewingItem(null);
  };

  return {
    stats, activeItems, currentlyDrawn, viewingItem, availablePool,
    drawRandomItem, acceptDrawnItem, finishItem, setViewingItem, 
    setCurrentlyDrawn, selectItemManually
  };
};