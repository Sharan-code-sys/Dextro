import { useEffect, useRef } from 'react';

/**
 * Manages modal dialog keyboard accessibility: captures opener focus on open,
 * moves focus inside the dialog, closes on Escape, and restores opener focus.
 */
export function useDialogA11y({ isOpen, onClose, focusRef }) {
  const openerRef = useRef(null);
  const wasOpenRef = useRef(false);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) {
      if (
        wasOpenRef.current &&
        openerRef.current &&
        openerRef.current.isConnected &&
        typeof openerRef.current.focus === 'function'
      ) {
        openerRef.current.focus();
      }
      wasOpenRef.current = false;
      openerRef.current = null;
      return undefined;
    }

    wasOpenRef.current = true;
    openerRef.current = typeof document !== 'undefined' ? document.activeElement : null;

    const focusTimer = setTimeout(() => {
      if (focusRef?.current && typeof focusRef.current.focus === 'function') {
        focusRef.current.focus();
      }
    }, 10);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current?.();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, focusRef]);
}
