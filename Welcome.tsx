import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Leaf } from 'lucide-react';
import { BotanicalSprig } from './Botanical';

export function WelcomeSection({ data }) {
  const [isOpened, setIsOpened] = useState(false);

  const toggleEnvelope = () => setIsOpened((current) => !current);

  return (
    <section
      id="welcome"
      className="relative flex flex-1 flex-col items-center justify-center px-4 sm:px-6 py-14 text-center overflow-hidden"
    >
      <BotanicalSprig className="hidden sm:block absolute top-6 left-6 w-28 h-28 text-[#78966B]/45 pointer-events-none" />
      <BotanicalSprig className="hidden sm:block absolute bottom-8 right-6 w-28 h-28 text-[#78966B]/45 rotate-180 pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
        className="relative z-10 max-w-xl w-full flex flex-col items-center"
      >
        <h1
          className="text-4xl sm:text-5xl md:text-6xl font-bold text-[#49634B] tracking-tight mb-3"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          {data.heading}
        </h1>
        <p
          className="text-xl sm:text-2xl text-[#78966B] mb-9"
          style={{ fontFamily: "'Dancing Script', cursive" }}
        >
          {data.subtitle}
        </p>

        <div className="relative w-[290px] sm:w-[320px] h-[250px] sm:h-[270px]">
          {[['left-2 top-14', -18], ['right-2 top-20', 24], ['left-12 bottom-2', 8]].map(([position, rotate], index) => (
            <motion.div
              key={position}
              aria-hidden="true"
              className={`absolute ${position} text-[#78966B]/55`}
              animate={{ y: [0, -9, 0], rotate: [rotate, rotate + 8, rotate] }}
              transition={{ duration: 4 + index, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Leaf className="w-5 h-5" />
            </motion.div>
          ))}

          <motion.div
            role="button"
            tabIndex={0}
            aria-label={isOpened ? 'Close the opening envelope' : 'Open the envelope'}
            aria-expanded={isOpened}
            onClick={toggleEnvelope}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                toggleEnvelope();
              }
            }}
            animate={{ y: [0, -7, 0] }}
            transition={{ y: { duration: 4.5, repeat: Infinity, ease: 'easeInOut' } }}
            className="absolute inset-x-0 top-5 mx-auto w-72 sm:w-80 h-48 sm:h-52 cursor-pointer select-none"
          >
            <div className="absolute inset-0 rounded-2xl bg-[#A8B99A] border-2 border-[#78966B]/65 shadow-[0_22px_45px_rgba(73,99,75,.22)]" />

            <motion.div
              animate={{
                y: isOpened ? -58 : 12,
                scale: isOpened ? 1.04 : 0.94,
                opacity: isOpened ? 1 : 0.86,
                zIndex: isOpened ? 35 : 10,
              }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className={`absolute inset-x-4 rounded-xl bg-[#FAF8F0] border border-[#A8B99A]/50 p-4 shadow-lg flex flex-col justify-center ${
                isOpened ? 'top-[-28px] h-[210px]' : 'top-5 bottom-4'
              }`}
            >
              <AnimatePresence>
                {isOpened && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ delay: 0.35, duration: 0.45 }}
                  >
                    <p className="text-lg text-[#49634B] mb-2" style={{ fontFamily: "'Dancing Script', cursive" }}>
                      For Sorna 🌿
                    </p>
                    <p className="text-xs sm:text-sm text-[#354638] leading-relaxed">
                      Disclaimer: Idha paathuttu enna thitta koodathu... 😂 Appuram, &apos;Unakku ithukku thevai illatha velai&apos; nu sollavum koodathu! 😂
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            <svg viewBox="0 0 320 200" className="absolute inset-0 w-full h-full z-20 pointer-events-none rounded-2xl" preserveAspectRatio="none">
              <polygon points="0,0 160,112 0,200" fill="#9BB08B" />
              <polygon points="320,0 160,112 320,200" fill="#9BB08B" />
              <polygon points="0,200 160,96 320,200" fill="#B5C5A7" />
            </svg>

            <motion.div
              animate={{ rotateX: isOpened ? 180 : 0, zIndex: isOpened ? 5 : 30 }}
              transition={{ duration: 0.65, ease: 'easeInOut' }}
              style={{ transformOrigin: 'top center', transformStyle: 'preserve-3d' }}
              className="absolute inset-x-0 top-0 h-28 pointer-events-none"
            >
              <svg viewBox="0 0 320 115" className="w-full h-full drop-shadow-sm" preserveAspectRatio="none">
                <polygon points="0,0 320,0 160,112" fill="#8EA67E" />
              </svg>
            </motion.div>

            <motion.div
              animate={{ scale: isOpened ? 0 : [1, 1.08, 1], opacity: isOpened ? 0 : 1 }}
              transition={{ scale: { duration: 1.8, repeat: Infinity }, opacity: { duration: 0.35 } }}
              className="absolute inset-x-0 mx-auto top-[calc(52%_-_1.5rem)] z-40 w-12 h-12 rounded-full bg-[#49634B] text-[#FAF8F0] shadow-md border-2 border-[#FAF8F0]/80 flex items-center justify-center"
            >
              <Heart className="w-5 h-5 fill-[#FAF8F0]/20" />
            </motion.div>
          </motion.div>
        </div>

      </motion.div>
    </section>
  );
}
