import { useRef } from 'react';
import { Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';

function PublicLayout() {
  const stageRef = useRef(null);

  const handleStageMouseMove = (e) => {
    const el = stageRef.current;
    if (!el) return;
    el.style.setProperty('--dx-mx', `${e.clientX}px`);
    el.style.setProperty('--dx-my', `${e.clientY}px`);
  };

  return (
    <div
      ref={stageRef}
      onMouseMove={handleStageMouseMove}
      className="dx-interactive-stage dx-bg-public relative min-h-screen overflow-x-clip"
    >
      {/* Soothing warm floating pastel orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <motion.div
          animate={{ x: [0, 26, 0], y: [0, -18, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -left-24 top-16 h-72 w-72 rounded-full bg-amber-200/35 blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -24, 0], y: [0, 22, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -right-20 top-1/4 h-80 w-80 rounded-full bg-rose-200/35 blur-3xl"
        />
        <motion.div
          animate={{ x: [0, 18, 0], y: [0, 16, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-10 left-1/3 h-72 w-72 rounded-full bg-sky-200/35 blur-3xl"
        />
      </div>

      <div className="relative z-10">
        <Outlet />
      </div>
    </div>
  );
}

export default PublicLayout;
