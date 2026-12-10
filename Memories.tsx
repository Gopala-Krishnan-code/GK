import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Camera, Heart, X } from 'lucide-react';

export function MemoriesSection({ data }) {
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  return (
    <section
      id="memories"
      className="relative z-10 py-20 px-4 sm:px-6 bg-[#FAF8F0]/85 border-y border-[#A8B99A]/30"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <h2
            className="text-3xl sm:text-4xl font-bold text-[#49634B] mb-3"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {data.sectionTitle}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {data.items.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.65, delay: index * 0.12 }}
              whileHover={{ y: -6 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedPhoto(item)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  setSelectedPhoto(item);
                }
              }}
              role="button"
              tabIndex={0}
              aria-label={`Open ${item.label}`}
              className="group relative h-[270px] cursor-pointer rounded-3xl bg-[#A8B99A]/45 border-2 border-[#78966B]/55 shadow-lg shadow-[#49634B]/10 outline-none focus:ring-2 focus:ring-[#78966B] focus:ring-offset-4 overflow-hidden"
            >
              <div className="absolute inset-0 bg-[#B4C2A5]" />
              <svg viewBox="0 0 320 270" className="absolute inset-0 w-full h-full" preserveAspectRatio="none" aria-hidden="true">
                <polygon points="0,0 160,150 0,270" fill="#9FB08F" />
                <polygon points="320,0 160,150 320,270" fill="#9FB08F" />
                <polygon points="0,270 160,128 320,270" fill="#BAC7AC" />
              </svg>
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 3.2 + index * 0.3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute inset-x-0 mx-auto top-[20%] z-20 w-[82%] rounded-2xl bg-[#FAF8F0] border border-[#A8B99A] px-5 py-7 text-center shadow-md"
              >
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#78966B] mb-2">
                  Memory {String(index + 1).padStart(2, '0')}
                </p>
                <p
                  className="text-2xl text-[#49634B]"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {item.label === `Memory ${index + 1}` ? `${['🌿', '🌸', '💚'][index] || '🌿'}  Open me` : item.label}
                </p>
              </motion.div>
              <motion.div
                animate={{ scale: [1, 1.07, 1] }}
                transition={{ duration: 1.8, repeat: Infinity }}
                className="absolute inset-x-0 mx-auto bottom-7 z-30 w-12 h-12 rounded-full bg-[#49634B] border-2 border-[#FAF8F0] text-[#FAF8F0] shadow-md flex items-center justify-center"
              >
                <Heart className="w-5 h-5 fill-[#FAF8F0]/20" />
              </motion.div>
            </motion.article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 z-50 bg-[#1E2D21]/70 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={selectedPhoto.label}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.88, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="relative max-w-lg w-full max-h-[90vh] overflow-y-auto bg-[#FAF8F0] rounded-3xl p-5 sm:p-6 border-2 border-[#A8B99A] shadow-2xl"
            >
              <button
                onClick={() => setSelectedPhoto(null)}
                aria-label="Close memory"
                className="absolute top-3 right-3 z-10 w-11 h-11 rounded-full bg-[#49634B] text-[#FAF8F0] flex items-center justify-center shadow-md hover:bg-[#354638] transition"
              >
                <X className="w-4 h-4" />
              </button>

              <motion.div
                initial={{ y: 34, scale: 0.92 }}
                animate={{ y: 0, scale: 1 }}
                transition={{ delay: 0.12, duration: 0.48 }}
                className="w-full aspect-[4/3] rounded-2xl overflow-hidden bg-white border-8 border-white shadow-md"
              >
                {selectedPhoto.imageUrl ? (
                  <img
                    src={selectedPhoto.imageUrl}
                    alt={selectedPhoto.label}
                    className="w-full h-full object-contain bg-[#F1F5E9]"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[#F1F5E9]">
                    <Camera className="w-9 h-9 text-[#78966B] mb-2" />
                    <p className="text-xl font-semibold text-[#49634B]">{selectedPhoto.label}</p>
                  </div>
                )}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.38, duration: 0.45 }}
                className="mt-5 text-center px-2"
              >
                <span className="inline-block text-xs font-medium text-[#78966B] mb-2">
                  {selectedPhoto.label} • {selectedPhoto.dateLabel}
                </span>
                <p className="text-base text-[#354638] leading-relaxed">
                  {selectedPhoto.message}
                </p>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
