'use client';
import { useState, useEffect, useRef } from 'react';
import { TOAST_MESSAGES } from '@/lib/constants';

export function useToast() {
  const [visible, setVisible] = useState(false);
  const [message, setMessage] = useState(TOAST_MESSAGES[0]);
  const indexRef = useRef(0);

  useEffect(() => {
    function show() {
      setMessage(TOAST_MESSAGES[indexRef.current % TOAST_MESSAGES.length]);
      indexRef.current++;
      setVisible(true);
      setTimeout(() => setVisible(false), 3800);
    }

    const initial = setTimeout(() => {
      show();
      const interval = setInterval(show, Math.random() * 20000 + 25000);
      return () => clearInterval(interval);
    }, 8000);

    return () => clearTimeout(initial);
  }, []);

  return { visible, message };
}
