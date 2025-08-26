import { useEffect, useState } from 'react';

interface KeyState {
  [key: string]: boolean;
}

export function useKeyboard() {
  const [keys, setKeys] = useState<KeyState>({});

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      setKeys((prev) => ({
        ...prev,
        [event.key]: true,
        [event.code]: true,
      }));
    };

    const handleKeyUp = (event: KeyboardEvent) => {
      setKeys((prev) => ({
        ...prev,
        [event.key]: false,
        [event.code]: false,
      }));
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  return keys;
}
