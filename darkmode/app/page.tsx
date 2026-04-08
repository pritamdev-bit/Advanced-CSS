'use client';
import { LucideAlarmCheck, LucideShieldCogCorner } from "lucide-react";
import { useEffect } from "react";


export default function Home() {
  useEffect(() => {
    const getTheme = () => {
      const theme = localStorage.getItem('theme');
      if (theme === 'dark') {
        document.documentElement.classList.add('dark');
        console.log(theme);
      } else {
        document.documentElement.classList.remove('dark');
      }
    }

    getTheme();
  }, [])


  const handleThemeChange = () => {
    const currentTheme = document.documentElement.classList.contains('dark') ? 'light' : 'dark'
    document.documentElement.classList.toggle('dark');
    localStorage.setItem('theme', currentTheme);
  }
  return (
    <div className="relative flex items-center justify-center h-screen">
      <div className="h-80 w-60 bg-neutral-100 dark:bg-neutral-800 shadow-2xl border border-neutral-200 dark:border-neutral-700 rounded-xl flex flex-col items-center justify-evenly overflow-hidden">
        <div className="animate-marquee flex">
          <LucideAlarmCheck size={48} strokeWidth={2} />
          <LucideShieldCogCorner size={48} strokeWidth={2} />
          <LucideAlarmCheck size={48} strokeWidth={2} />
          <LucideShieldCogCorner size={48} strokeWidth={2} />
        </div>
        <p className="text-sm text-center">Add some random text here to see how it works with the marquee animation on click of the button</p>
        <button
          className="bg-neutral-800 dark:bg-neutral-100 dark:text-black text-white px-4 py-2 rounded-2xl cursor-pointer"
          onClick={handleThemeChange}
        >
          Switch Theme
        </button>
      </div>
    </div>
  );
}
