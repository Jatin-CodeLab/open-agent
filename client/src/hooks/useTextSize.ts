import { useState, useEffect } from 'react';

export type TextSize = 'small' | 'default' | 'large';

const STORAGE_KEY = 'text-size';

export function useTextSize() {
  const [textSize, setTextSize] = useState<TextSize>(() => {
    try {
      const savedSize = localStorage.getItem(STORAGE_KEY);

      if (savedSize === 'small' || savedSize === 'default' || savedSize === 'large') {
        return savedSize;
      }
    } catch {}

    return 'default';
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, textSize);
    } catch {}
  }, [textSize]);

  return { textSize, setTextSize };
}
