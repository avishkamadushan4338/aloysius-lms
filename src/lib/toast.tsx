import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from 'react';
import { Icon } from '../components/Icon';

const ToastContext = createContext<(message: string) => void>(() => {});

/** Small confirmation toast used across the staff portal ("Published — students notified"). */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [message, setMessage] = useState('');
  const timer = useRef<number>(undefined);

  const flash = useCallback((m: string) => {
    window.clearTimeout(timer.current);
    setMessage(m);
    timer.current = window.setTimeout(() => setMessage(''), 2400);
  }, []);

  return (
    <ToastContext.Provider value={flash}>
      {children}
      {message && (
        <div className="toast" role="status">
          <Icon name="check" size={16} />
          {message}
        </div>
      )}
    </ToastContext.Provider>
  );
}

export const useToast = () => useContext(ToastContext);
