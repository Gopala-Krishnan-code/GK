import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { BotanicalFlower, BotanicalSprig } from './Botanical';

export function LoveLetterSection({ data }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section id="letter" className="relative z-10 py-20 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <h2
            className="text-3xl sm:text-4xl font-bold text-[#49634B]"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {data.sectionTitle || 'A Letter For You 💌'}
          </h2>
        </motion.div>

        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.div
              key="closed-letter"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94 }}
              className="relative max-w-xl mx-auto"
            >
              <motion.button
                type="button"
                onClick={() => setIsOpen(true)}
                whileHover={{ y: -5, scale: 1.01 }}
                whileTap={{ scale: 0.97 }}
                aria-expanded="false"
                aria-label="Open A Letter From My Heart"
                className="relative w-full h-[300px] sm:h-[340px] rounded-3xl bg-[#A8B99A] border-2 border-[#78966B]/60 shadow-xl shadow-[#49634B]/15 outline-none focus:ring-2 focus:ring-[#78966B] focus:ring-offset-4"
              >
                <svg viewBox="0 0 600 340" className="absolute inset-0 w-full h-full rounded-3xl" preserveAspectRatio="none" aria-hidden="true">
                  <polygon points="0,0 300,190 0,340" fill="#9FB08F" />
                  <polygon points="600,0 300,190 600,340" fill="#9FB08F" />
                  <polygon points="0,340 300,150 600,340" fill="#BAC7AC" />
                  <polygon points="0,0 600,0 300,185" fill="#8EA67E" />
                </svg>
                <motion.div
                  animate={{ scale: [1, 1.18, 1], opacity: [1, 0.62, 1] }}
                  transition={{ duration: 1.2, repeat: Infinity }}
                  className="absolute inset-x-0 mx-auto top-[calc(57%_-_1.75rem)] z-20 w-14 h-14 rounded-full bg-[#49634B] border-2 border-[#FAF8F0] text-[#FAF8F0] shadow-md flex items-center justify-center text-2xl"
                >
                  <span aria-hidden="true">💚</span>
                </motion.div>
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key="open-letter"
              initial={{ opacity: 0, y: 50, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.96 }}
              transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
              className="relative bg-[#FAF8F0] rounded-3xl border border-[#A8B99A]/60 shadow-xl shadow-[#49634B]/10 overflow-hidden"
            >
              <div className="relative z-10 p-7 sm:p-12 md:p-14">
                <BotanicalSprig className="absolute -top-3 -right-3 w-28 h-28 text-[#A8B99A]/45 pointer-events-none" />
                <BotanicalSprig className="absolute -bottom-3 -left-3 w-28 h-28 text-[#A8B99A]/45 rotate-180 pointer-events-none" />
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="relative z-10 mb-7 inline-flex min-h-11 items-center gap-2 rounded-full px-3 py-2 text-sm text-[#78966B] hover:bg-[#F1F5E9] hover:text-[#49634B] transition"
                  aria-expanded="true"
                >
                  <X className="w-4 h-4" />
                  Close letter
                </button>

                {data.salutation && (
                  <p
                    className="text-2xl sm:text-3xl text-[#49634B] mb-6"
                    style={{ fontFamily: "'Dancing Script', cursive" }}
                  >
                    {data.salutation}
                  </p>
                )}

                <div className="whitespace-pre-line text-base sm:text-[17px] text-[#354638] leading-[1.9] tracking-[0.01em] font-normal">
                  {data.body}
                </div>

                {data.signOff && (
                  <div className="mt-10 pt-6 border-t border-[#A8B99A]/35 flex items-center justify-between">
                    <p
                      className="text-2xl text-[#49634B]"
                      style={{ fontFamily: "'Dancing Script', cursive" }}
                    >
                      {data.signOff}
                    </p>
                    <BotanicalFlower className="w-10 h-10 text-[#78966B]/60" />
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
