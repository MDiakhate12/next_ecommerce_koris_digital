'use client';
import { useToast } from '@/hooks/useToast';

export default function Toast() {
  const { visible, message } = useToast();
  return (
    <div className={`toast${visible ? ' show' : ''}`}>
      <span className="toast__dot"></span>
      <span>{message}</span>
    </div>
  );
}
