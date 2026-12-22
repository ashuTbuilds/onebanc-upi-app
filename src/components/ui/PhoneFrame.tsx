import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../../state/AppContext';

interface PhoneFrameProps {
  children: React.ReactNode;
  scale?: number;
  className?: string;
}

/**
 * Clean 392×844 iPhone-proportioned viewport frame.
 * Demo time switcher intentionally lives OUTSIDE this frame (fixes Reviewer Point #7!).
 */
export const PhoneFrame: React.FC<PhoneFrameProps> = ({
  children,
  className = '',
}) => {
  const { toast } = useApp();

  return (
    <div
      className={`relative w-[390px] h-[844px] rounded-[46px] bg-[#0D1120] p-[9px] phone-shadow shrink-0 select-none ${className}`}
    >
      {/* Subtle Dynamic Island notch */}
      <div className="pointer-events-none absolute top-[18px] left-1/2 -translate-x-1/2 w-[96px] h-[24px] rounded-full bg-[#0D1120]/95 z-30" />

      <div className="relative w-full h-full rounded-[38px] overflow-hidden bg-[#F6F7F9] flex flex-col">
        {children}

        {/* Non-blocking in-app toast */}
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.96 }}
              className="pointer-events-none absolute bottom-[92px] left-4 right-4 z-50 flex justify-center"
            >
              <div className="bg-[#0D1120]/95 text-white text-[12px] font-semibold px-4 py-2.5 rounded-full shadow-xl text-center backdrop-blur-md">
                {toast}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
