import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Leaf, Lock, Video, Phone } from 'lucide-react';

export function WhatsAppOpening({ onEnter }) {
  const [showSecond, setShowSecond] = useState(false);
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const secondTimer = window.setTimeout(() => setShowSecond(true), 1800);
    const buttonTimer = window.setTimeout(() => setShowButton(true), 3600);
    return () => {
      window.clearTimeout(secondTimer);
      window.clearTimeout(buttonTimer);
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7 }}
      className="fixed inset-0 z-[100] bg-[#EDE8DD]"
    >
      <header className="h-16 sm:h-20 bg-[#49634B] text-[#FAF8F0] flex items-center px-4 sm:px-7 shadow-md">
        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#A8B99A]/60 flex items-center justify-center mr-3">
          <Leaf className="w-5 h-5" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-semibold text-sm sm:text-base">GK</p>
          <p className="text-[11px] sm:text-xs text-[#E5ECD9]">online</p>
        </div>
        <Video className="w-5 h-5 mx-2 sm:mx-3 opacity-90" />
        <Phone className="w-5 h-5 ml-2 opacity-90" />
      </header>

      <div
        className="relative h-[calc(100%-4rem)] sm:h-[calc(100%-5rem)] overflow-y-auto px-4 sm:px-8 py-6"
        style={{
          backgroundColor: '#E8E3D7',
          backgroundImage:
            'radial-gradient(circle at 20% 20%, rgba(73,99,75,.055) 0 2px, transparent 2px), radial-gradient(circle at 70% 60%, rgba(73,99,75,.04) 0 1.5px, transparent 1.5px)',
          backgroundSize: '26px 26px, 34px 34px',
        }}
      >
        <div className="max-w-xl mx-auto flex flex-col min-h-full">
          <div className="mx-auto mb-6 px-3 py-1.5 rounded-md bg-[#FAF8F0]/90 border border-[#A8B99A]/35 text-[11px] text-[#78966B] flex items-center gap-1.5 shadow-sm">
            <Lock className="w-3 h-3" />
            <span>Messages are end-to-end just for this moment</span>
          </div>

          <div className="flex-1" />

          <div className="pb-8">
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="max-w-[82%] sm:max-w-[70%] bg-[#FAF8F0] rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm border border-[#D8D4C8]"
            >
              <p className="text-sm sm:text-base text-[#354638] leading-relaxed">Hello...</p>
              <p className="text-right text-[10px] text-[#78966B] mt-1">7:06 PM</p>
            </motion.div>

            <AnimatePresence>
              {showSecond && (
                <motion.div
                  initial={{ opacity: 0, y: 12, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.45, ease: 'easeOut' }}
                  className="mt-2 max-w-[82%] sm:max-w-[70%] bg-[#DFF2D2] rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm border border-[#C8DDBB]"
                >
                  <p className="text-sm sm:text-base text-[#354638] leading-relaxed">
                    Na unaku oru website pannierukan paru...
                  </p>
                  <p className="text-right text-[10px] text-[#78966B] mt-1">7:06 PM</p>
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {showButton && (
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-7 flex justify-center"
                >
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={onEnter}
                    className="px-7 py-3.5 rounded-full bg-[#49634B] text-[#FAF8F0] font-medium text-sm shadow-lg shadow-[#49634B]/20 border border-[#A8B99A]"
                  >
                    Open Your Surprise 💚
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
