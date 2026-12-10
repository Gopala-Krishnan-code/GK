import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Leaf } from 'lucide-react';
import { INITIAL_CONTENT } from './content';
import { FloatingLeaves } from './Botanical';
import { Navbar } from './Navbar';
import { WelcomeSection } from './Welcome';
import { MemoriesSection } from './Memories';
import { LoveLetterSection } from './LoveLetter';
import { SpotifyDedicationSection } from './Spotify';
import { MusicCornerSection } from './MusicCorner';
import { FinalSurpriseSection } from './FinalSurprise';
import { VideoSection } from './VideoSection';
import { WhatsAppOpening } from './WhatsAppOpening';

export default function App() {
  const [content] = useState(() => {
    try {
      const saved = localStorage.getItem('sorna_little_world_v3');
      if (!saved) return INITIAL_CONTENT;

      const savedContent = JSON.parse(saved);
      const defaultMemories = new Map(
        INITIAL_CONTENT.memories.items.map((item) => [item.id, item])
      );
      const previousFinalMessage = `This little world was made quietly, with all the memories, words and moments that mattered.

Whatever today feels like, I hope it leaves you with a small smile and a little warmth.`;

      return {
        ...savedContent,
        memories: {
          ...savedContent.memories,
          items: savedContent.memories.items.map((item, index) => {
            const defaultMemory = defaultMemories.get(item.id);
            const message =
              typeof item.message === 'string'
                ? item.message === '[Your personal message for this photograph]'
                  ? defaultMemory?.message ?? item.message
                  : item.message.replace(/&#x20;/gi, ' ')
                : defaultMemory?.message ?? item.message;

            return {
              ...item,
              label:
                !item.label || item.label === `Memory ${index + 1}`
                  ? defaultMemory?.label ?? item.label
                  : item.label,
              dateLabel:
                !item.dateLabel || item.dateLabel === 'A little moment'
                  ? defaultMemory?.dateLabel ?? item.dateLabel
                  : item.dateLabel,
              message,
              ...(defaultMemory && item.imageUrl?.startsWith('/image/')
                ? { imageUrl: defaultMemory.imageUrl }
                : {})
            };
          })
        },
        finalSurprise: {
          ...savedContent.finalSurprise,
          ...(savedContent.finalSurprise?.message === previousFinalMessage ||
          !savedContent.finalSurprise?.message
            ? { message: INITIAL_CONTENT.finalSurprise.message }
            : {})
        }
      };
    } catch {
      return INITIAL_CONTENT;
    }
  });

  const [currentPage, setCurrentPage] = useState(0);
  const [showWhatsAppOpening, setShowWhatsAppOpening] = useState(true);

  // Load Google Fonts (Playfair Display, Poppins, Dancing Script)
  useEffect(() => {
    const linkId = 'sorna-botanical-fonts';
    if (!document.getElementById(linkId)) {
      const link = document.createElement('link');
      link.id = linkId;
      link.rel = 'stylesheet';
      link.href =
        'https://fonts.googleapis.com/css2?family=Dancing+Script:wght@500;600;700&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500&family=Poppins:wght@300;400;500;600&display=swap';
      document.head.appendChild(link);
    }
  }, []);

  // Persist user customizations locally
  useEffect(() => {
    try {
      localStorage.setItem('sorna_little_world_v3', JSON.stringify(content));
    } catch {
      // Ignore storage quota issues with large photos
    }
  }, [content]);

  const goToPage = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      className="min-h-screen w-full overflow-x-hidden bg-[#F1F5E9] text-[#354638] selection:bg-[#A8B99A]/40 selection:text-[#49634B]"
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      {/* Ambient Floating Green Botanical Leaves */}
      <FloatingLeaves />

      {/* Sticky Botanical Navigation Bar */}
      <Navbar onHome={() => goToPage(0)} />

      <main>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, x: 24, scale: 0.992 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -24, scale: 0.992 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="min-h-[calc(100vh-4rem)] flex flex-col"
          >
            {currentPage === 0 && <WelcomeSection data={content.welcome} />}
            {currentPage === 1 && <MemoriesSection data={content.memories} />}
            {currentPage === 2 && <VideoSection />}
            {currentPage === 3 && <LoveLetterSection data={content.loveLetter} />}
            {currentPage === 4 && <SpotifyDedicationSection data={content.dedicatedSong} />}
            {currentPage === 5 && <MusicCornerSection cornerData={content.musicCorner} />}
            {currentPage === 6 && <FinalSurpriseSection data={content.finalSurprise} />}

            <div className="mt-auto px-4 py-6 flex justify-center">
              <motion.button
                type="button"
                onClick={() => goToPage(currentPage < 6 ? currentPage + 1 : 0)}
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center gap-2 rounded-full bg-[#49634B] px-7 py-3 text-sm font-medium text-[#FAF8F0] shadow-md transition hover:bg-[#3B523D] focus:outline-none focus:ring-2 focus:ring-[#78966B] focus:ring-offset-2"
              >
                <span>{currentPage < 6 ? 'Next Page' : 'Back to Home'}</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </div>
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Subtle Botanical Footer */}
      <footer className="relative z-10 py-8 px-4 text-center border-t border-[#A8B99A]/35 bg-[#FAF8F0]/70">
        <p className="text-xs text-[#78966B] flex items-center justify-center gap-1.5">
          <span>Made for Sorna</span>
          <Leaf className="w-3.5 h-3.5" />
        </p>
      </footer>

      <AnimatePresence>
        {showWhatsAppOpening && (
          <WhatsAppOpening onEnter={() => setShowWhatsAppOpening(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}
