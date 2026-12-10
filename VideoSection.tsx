import React from 'react';
import { motion } from 'framer-motion';
import { Download } from 'lucide-react';
import videoSrc from './image/1209.mp4';
import videoPoster from './image/WhatsApp Image 2026-12-09 at 7.06.41 PM.jpeg';

export function VideoSection() {
  return (
    <section
      id="video"
      className="relative z-10 py-20 px-4 sm:px-6 bg-[#FAF8F0]/85 border-y border-[#A8B99A]/30"
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-10"
        >
          <h2
            className="text-3xl sm:text-4xl font-bold text-[#49634B]"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            A Video Made for You 🎬
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.8 }}
          className="mx-auto w-full rounded-[1.75rem] overflow-hidden bg-[#49634B] p-2 sm:p-3 border-2 border-[#A8B99A] shadow-xl shadow-[#49634B]/15"
          style={{ maxWidth: 'min(100%, 42.1875vh)' }}
        >
          <video
            className="block w-full aspect-[9/16] max-h-[75vh] mx-auto rounded-[1.25rem] bg-[#1E2D21] object-contain"
            src={videoSrc}
            poster={videoPoster}
            controls
            preload="metadata"
            playsInline
          >
            Your browser does not support the video element.
          </video>
        </motion.div>
        <div className="mt-6 flex justify-center">
          <a
            href={videoSrc}
            download="A-Little-Video-Made-for-You.mp4"
            className="inline-flex items-center gap-2 rounded-full bg-[#49634B] px-6 py-3 text-sm font-medium text-[#FAF8F0] shadow-md transition hover:bg-[#3B523D] focus:outline-none focus:ring-2 focus:ring-[#78966B] focus:ring-offset-2"
          >
            <Download className="w-4 h-4" />
            <span>Download Video</span>
          </a>
        </div>
      </div>
    </section>
  );
}
