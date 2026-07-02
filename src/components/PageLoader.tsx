import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export function PageLoader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 900);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: loading ? 1 : 0 }}
      transition={{ duration: 0.4 }}
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-slate-950 ${
        loading ? 'pointer-events-auto' : 'pointer-events-none'
      }`}
      aria-hidden={!loading}
    >
      <div className="flex flex-col items-center gap-4">
        <motion.div
          className="h-12 w-12 rounded-full border-2 border-sky-500/30 border-t-sky-400"
          animate={{ rotate: 360 }}
          transition={{ duration: 0.9, repeat: Infinity, ease: 'linear' }}
        />
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="font-display text-sm tracking-[0.2em] text-slate-300 uppercase"
        >
          Loading
        </motion.p>
      </div>
    </motion.div>
  );
}
