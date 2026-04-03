'use client';
import { useState, useEffect } from 'react';
import { OFFER_DEADLINE } from '@/lib/constants';

interface CountdownValues {
  days: string;
  hours: string;
  mins: string;
  secs: string;
}

export function useCountdown(): CountdownValues {
  const [values, setValues] = useState<CountdownValues>({ days: '00', hours: '00', mins: '00', secs: '00' });

  useEffect(() => {
    const deadline = new Date(OFFER_DEADLINE).getTime();
    function tick() {
      const diff = deadline - Date.now();
      if (diff <= 0) {
        setValues({ days: '00', hours: '00', mins: '00', secs: '00' });
        return;
      }
      setValues({
        days:  String(Math.floor(diff / 86400000)).padStart(2, '0'),
        hours: String(Math.floor((diff % 86400000) / 3600000)).padStart(2, '0'),
        mins:  String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0'),
        secs:  String(Math.floor((diff % 60000) / 1000)).padStart(2, '0'),
      });
    }
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return values;
}
