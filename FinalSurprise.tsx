import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Leaf, Heart, Mail, MailOpen, Music, Play, Pause, Volume2, VolumeX,
  ExternalLink, X, ArrowUp, Camera, Sparkles, Check, Disc,
  ChevronDown, Menu, QrCode, Edit3, Eye, RotateCcw
} from 'lucide-react';

import { BotanicalFlower } from './Botanical';

export function FinalSurpriseSection({ data }) {
  return (
    <section
      id="final"
      className="relative z-10 py-24 px-4 sm:px-6 overflow-hidden"
    >
      <div className="max-w-3xl mx-auto text-center">
        {/* Gentle Animated Botanical Flower */}
        <motion.div
          animate={{ rotate: [0, 6, -6, 0], scale: [1, 1.05, 1] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="inline-flex items-center justify-center mb-6"
        >
          <BotanicalFlower className="w-16 h-16 text-[#78966B]" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.85 }}
        >
          <h2
            className="text-3xl sm:text-5xl font-bold text-[#49634B] mb-8"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {data.heading}
          </h2>

          {/* Final Personal Message Card */}
          <div className="bg-[#FAF8F0] rounded-3xl p-7 sm:p-11 border border-[#A8B99A]/70 shadow-lg shadow-[#49634B]/10 mb-8">
            <p className="whitespace-pre-line text-base sm:text-lg text-[#354638] leading-[1.85]">
              {data.message}
            </p>
          </div>

        </motion.div>
      </div>
    </section>
  );
}
