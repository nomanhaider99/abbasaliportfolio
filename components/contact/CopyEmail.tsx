'use client';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export default function CopyEmail({ email }: { email: string }) {
  const [toast, setToast] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      window.location.href = `mailto:${email}`;
      return;
    }
    setToast(true);
    setTimeout(() => setToast(false), 2000);
  };
  return (
    <>
      <button
        type="button"
        onClick={copy}
        className="display break-words text-left text-2xl underline-offset-8 hover:underline md:text-4xl"
        aria-label={`Copy email address ${email}`}
      >
        {email}
      </button>
      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            className="inverted fixed bottom-6 left-1/2 z-[120] -translate-x-1/2 rounded-full border-2 border-cream bg-blueberry px-6 py-3 font-mono text-sm uppercase text-cream"
          >
            Email copied ✦
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
