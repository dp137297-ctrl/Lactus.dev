import { useEffect, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';

export function Brand({ className = '' }: { className?: string }) {
  return <span className={`wordmark ${className}`}>lactus<span className="wordmark-dot">.</span></span>;
}

export function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reducedMotion = useReducedMotion();
  return <motion.div className={className} initial={reducedMotion ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>;
}

export function Dialog({ title, children, onClose, drawer = false, wide = false }: { title: string; children: ReactNode; onClose: () => void; drawer?: boolean; wide?: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    const site = document.getElementById('site-content');
    document.body.style.overflow = 'hidden';
    if (site) site.inert = true;
    const timeout = window.setTimeout(() => {
      const autofocus = ref.current?.querySelector<HTMLElement>('[data-autofocus]');
      (autofocus || ref.current)?.focus({ preventScroll: true });
    }, 80);
    function handleKey(event: KeyboardEvent) {
      if (event.key === 'Escape') closeRef.current();
      if (event.key !== 'Tab' || !ref.current) return;
      const elements = [...ref.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), summary, [tabindex="0"]')].filter((element) => element.getClientRects().length > 0 && element.tabIndex >= 0);
      const first = elements[0];
      const last = elements[elements.length - 1];
      if (!first) { event.preventDefault(); return; }
      const outsidePanel = !ref.current.contains(document.activeElement);
      if (event.shiftKey && (document.activeElement === first || document.activeElement === ref.current || outsidePanel)) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && (document.activeElement === last || document.activeElement === ref.current || outsidePanel)) { event.preventDefault(); first.focus(); }
    }
    document.addEventListener('keydown', handleKey);
    return () => {
      window.clearTimeout(timeout);
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = previousOverflow;
      if (site) site.inert = false;
      if (previousFocus?.isConnected) previousFocus.focus({ preventScroll: true });
    };
  }, []);

  return createPortal(<motion.div className={`dialog-root ${drawer ? 'dialog-root--drawer' : ''}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
    <div className="dialog-backdrop" onClick={onClose} aria-hidden="true" />
    <motion.section ref={ref} className={`dialog-panel ${drawer ? 'dialog-panel--drawer' : ''} ${wide ? 'dialog-panel--wide' : ''}`} role="dialog" aria-modal="true" aria-label={title} tabIndex={-1} initial={reducedMotion ? false : drawer ? { x: '100%' } : { y: 24, scale: 0.98 }} animate={{ x: 0, y: 0, scale: 1 }} exit={reducedMotion ? undefined : drawer ? { x: '100%' } : { y: 12, scale: 0.98 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
      <button className="icon-button dialog-close" onClick={onClose} aria-label="Close dialog"><X size={21} /></button>{children}
    </motion.section>
  </motion.div>, document.body);
}

export function AppleMark() {
  return <svg viewBox="0 0 24 27" fill="currentColor" aria-hidden="true"><path d="M19.5 14.1c0-3.3 2.7-4.9 2.8-5-1.5-2.2-3.8-2.5-4.6-2.5-1.9-.2-3.8 1.1-4.8 1.1-1 0-2.5-1.1-4.1-1.1C6.6 6.7 4.4 8 3.3 10c-2.3 4-.6 9.9 1.6 13.1 1.1 1.6 2.3 3.3 4 3.2 1.6-.1 2.2-1 4.2-1 1.9 0 2.5 1 4.2 1 1.8 0 2.9-1.6 3.9-3.2 1.2-1.8 1.7-3.5 1.8-3.6-.1 0-3.5-1.3-3.5-5.4zM16.3 4.6C17.2 3.5 17.9 2 17.7.4c-1.4.1-3.1.9-4.1 2-1 1.1-1.8 2.6-1.5 4.1 1.5.1 3.1-.8 4.2-1.9z" /></svg>;
}
