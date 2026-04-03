'use client';
import { useState, useEffect, useRef } from 'react';
import { TOAST_MESSAGES } from '@/lib/constants';

export function useToast() {
  const [visible, setVisible] = useState(false);
  const [message, setMessage] = useState('');
  const messagesRef = useRef<string[]>([]);
  const indexRef = useRef(0);

  // Charge les messages depuis l'API, tombe sur les statiques si vide
  useEffect(() => {
    fetch('/api/inscriptions/toasts')
      .then((r) => r.json())
      .then((json) => {
        const live: string[] = json.success && json.data.length > 0 ? json.data : [];
        // Mélange les messages DB avec les statiques pour plus de variété
        const combined = live.length > 0 ? [...live, ...TOAST_MESSAGES] : TOAST_MESSAGES;
        // Shuffle
        messagesRef.current = combined.sort(() => Math.random() - 0.5);
      })
      .catch(() => {
        messagesRef.current = TOAST_MESSAGES;
      });
  }, []);

  useEffect(() => {
    function show() {
      const pool = messagesRef.current.length > 0 ? messagesRef.current : TOAST_MESSAGES;
      setMessage(pool[indexRef.current % pool.length]);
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
