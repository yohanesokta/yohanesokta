import { useState, useEffect } from 'react';
import { motion as Motion } from 'framer-motion';

const DelayedCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [isVisible, setIsVisible] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);
  const [isFinePointer, setIsFinePointer] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(pointer: fine)');
    setIsFinePointer(mediaQuery.matches);

    const handleMediaChange = (e) => setIsFinePointer(e.matches);
    mediaQuery.addEventListener('change', handleMediaChange);

    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);

      const target = e.target;
      const interactive = Boolean(
        target?.closest?.('a, button, input, textarea, [role="button"], video')
      );
      setIsInteractive(interactive);
    };

    const handleMouseLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      mediaQuery.removeEventListener('change', handleMediaChange);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [isVisible]);

  if (!isFinePointer || !isVisible) return null;

  return (
    <Motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 rounded-full pointer-events-none z-[9999] border border-emerald-400/50 bg-emerald-400/5 mix-blend-screen"
      animate={{
        x: mousePosition.x - (isInteractive ? 22 : 16),
        y: mousePosition.y - (isInteractive ? 22 : 16),
        width: isInteractive ? 44 : 32,
        height: isInteractive ? 44 : 32,
        opacity: isInteractive ? 0.85 : 0.45,
      }}
      transition={{
        type: 'spring',
        stiffness: 260,
        damping: 26,
        mass: 0.4,
      }}
    />
  );
};

export default DelayedCursor;
