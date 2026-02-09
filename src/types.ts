// הגדרה של איך נראה פריט בודד (למשל פרק תהילים)
export interface AppItem {
  id: number;       // מזהה ייחודי (מספר הפרק)
  shortId: string;  // הייצוג המקוצר שמופיע בעיגול (למשל "א", "ב" או "1")
  label: string;    // השם המלא שמוצג (למשל "פרק א'")
  content?: string; // התוכן של הפרק (אופציונלי, לקריאה)
}

// הגדרה של מבנה הנתונים לסטטיסטיקה למעלה
export interface AppStats {
  booksCompleted: number;     // מספר הספרים שהושלמו (מחזורים של 150)
  remainingToDraw: number;    // כמה פרקים נשארו בקופה
  chaptersRead: number;       // כמה פרקים נקראו במחזור הנוכחי
  totalChapters: number;      // סך הכל פרקים (בדרך כלל 150)
  chaptersInProgress: number; // כמה פרקים נמצאים כרגע ברשימת ה"בקריאה"
}