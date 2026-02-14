import { useState, useEffect } from 'react';

const WELCOME_STORAGE_KEY = 'shopaleena_welcome_seen';

export function useWelcomeToast() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const checkWelcome = () => {
      try {
        const hasSeenWelcome = localStorage.getItem(WELCOME_STORAGE_KEY);
        
        if (!hasSeenWelcome) {
          const timer = setTimeout(() => {
            setOpen(true);
          }, 500);

          return () => clearTimeout(timer);
        }
      } catch (error) {
        console.error('Error checking welcome toast:', error);
      }
    };

    const timer = checkWelcome();
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, []);

  const close = () => {
    setOpen(false);
    try {
      localStorage.setItem(WELCOME_STORAGE_KEY, 'true');
    } catch (error) {
      console.error('Error saving welcome toast state:', error);
    }
  };

  useEffect(() => {
    if (open) {
      const autoCloseTimer = setTimeout(() => {
        setOpen(false);
        try {
          localStorage.setItem(WELCOME_STORAGE_KEY, 'true');
        } catch (error) {
          console.error('Error saving welcome toast state:', error);
        }
      }, 10000);

      return () => clearTimeout(autoCloseTimer);
    }
  }, [open]);

  return { open, close };
}

