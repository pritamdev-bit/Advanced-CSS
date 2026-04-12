"use client"

import { MoonIcon, SunIcon } from 'lucide-react'
import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'

const ModeToggle = () => {
    const { theme, setTheme } = useTheme();
    const [systemTheme, setSystemTheme] = useState<'light' | 'dark'>('light');

    useEffect(() => {
        const mediaquery = window.matchMedia('(prefers-color-scheme: dark)');
        setSystemTheme(mediaquery.matches ? 'dark' : 'light');

        const handleChange = (e: MediaQueryListEvent) => {
            setSystemTheme(mediaquery.matches ? 'dark' : 'light');
        };
        mediaquery.addEventListener('change', handleChange);
        return () => {
            mediaquery.removeEventListener('change', handleChange);
        }
    }, [])

const SWITCH_THEME = () => {
    switch (theme) {
        case 'light':
            setTheme('dark');
            return;
        case 'dark':
            setTheme('light');
            return;
        case 'system':
            setTheme(systemTheme === 'dark' ? 'light' : 'dark');
            return;
    }
};

  return (
    <button 
        onClick={SWITCH_THEME} 
        className='absolute flex items-center border border-neutral-200 dark:border-neutral-800 rounded-md justify-center top-6 right-8'>
      <SunIcon className='absolute inset-0 size-6 shrink-0 text-neutral-500 dark:scale-0 scale-100 dark:rotate-45 transition-all duration-300 m-auto'/>
      <MoonIcon className='absolute inset-0 size-6 shrink-0 dark:text-neutral-200 rotate-45 dark:scale-100 scale-0 dark:rotate-0 transition-all duration-300 m-auto'/>
    </button>
  )
}

export default ModeToggle
