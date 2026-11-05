'use client';

import { useEffect, useRef } from 'react';
import { useResumeStore } from '../store/useResumeStore';

/**
 * Custom hook to debounce auto-saving to Cloudflare D1 API route by 800ms
 */
export function useAutoSave(delayMs: number = 800) {
  const isDirty = useResumeStore((state) => state.isDirty);
  const triggerSave = useResumeStore((state) => state.triggerSave);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!isDirty) return;

    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    timerRef.current = setTimeout(() => {
      triggerSave();
    }, delayMs);

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [isDirty, triggerSave, delayMs]);
}

