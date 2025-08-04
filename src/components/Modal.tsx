import { ReactNode, useEffect, useRef, useState } from "react";

export interface ModalProps {
  open: boolean;
  onClose?: () => void;
  children: ReactNode;
}

export function Modal({ open, onClose, children }: ModalProps) {
  const [visible, setVisible] = useState(open);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (open) {
      setVisible(true);
    } else {
      timeoutRef.current = setTimeout(() => setVisible(false), 200);
    }
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [open]);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center transition-colors duration-200 ${
        open ? "bg-black/60" : "bg-black/0"
      }`}
    >
      <div
        className={`relative bg-white rounded-2xl shadow-2xl p-6 max-w-md w-full transform transition-all duration-200
          ${open ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 translate-y-4"}
        `}
      >
        {onClose && (
          <button
            className="absolute top-2 right-2 text-magenta text-2xl font-bold hover:text-primary"
            onClick={onClose}
            aria-label="Close"
          >
            &times;
          </button>
        )}
        {children}
      </div>
    </div>
  );
}
