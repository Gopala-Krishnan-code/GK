import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Leaf, Heart, Mail, MailOpen, Music, Play, Pause, Volume2, VolumeX,
  ExternalLink, X, ArrowUp, Camera, Sparkles, Check, Disc,
  ChevronDown, Menu, QrCode, Edit3, Eye, RotateCcw
} from 'lucide-react';

import { SpotifyQRCode } from './QR';
import { BotanicalSprig } from './Botanical';

export function SpotifyDedicationSection({ data }) {
  return (
    <section id="song" className="relative z-10 py-20 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <h2
            className="text-3xl sm:text-4xl font-bold text-[#49634B] mb-3"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {data.sectionTitle}
          </h2>
          <p className="text-sm sm:text-base text-[#354638]/80">
            A melody that carries what words sometimes cannot.
          </p>
        </motion.div>

        {/* Dedicated Sage-Green & Cream Music Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-br from-[#A8B99A]/40 via-[#FAF8F0] to-[#E9F0E1] rounded-3xl p-6 sm:p-10 border-2 border-[#A8B99A]/75 shadow-xl shadow-[#49634B]/10"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Left Side: Custom Botanical Album Art + Song Details */}
            <div className="md:col-span-7 flex flex-col items-center md:items-start text-center md:text-left">
              {/* Botanical Vinyl Cover Illustration */}
              <div className="relative w-44 h-44 sm:w-48 sm:h-48 rounded-2xl bg-[#49634B] p-4 shadow-lg mb-6 flex items-center justify-center overflow-hidden border border-[#A8B99A]">
                <BotanicalSprig className="absolute -top-2 -left-2 w-20 h-20 text-[#A8B99A]/40" />
                <BotanicalSprig className="absolute -bottom-2 -right-2 w-20 h-20 text-[#A8B99A]/40 rotate-180" />
                {/* Vinyl Disc Illustration */}
                <div className="w-32 h-32 rounded-full bg-[#1E2D21] border-4 border-[#A8B99A]/50 flex items-center justify-center shadow-inner">
                  <div className="w-12 h-12 rounded-full bg-[#FAF8F0] border-2 border-[#78966B] flex items-center justify-center">
                    <Music className="w-5 h-5 text-[#49634B]" />
                  </div>
                </div>
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#49634B]/10 text-[#49634B] text-xs font-semibold mb-2">
                <Disc className="w-3.5 h-3.5" />
                <span>Dedicated Track</span>
              </div>

              <h3
                className="text-2xl sm:text-3xl font-bold text-[#49634B] mb-1.5"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {data.songTitle}
              </h3>

              <p className="text-sm sm:text-base font-medium text-[#354638]/85 mb-4">
                {data.artists}
              </p>

              {data.movieDetails && (
                <p className="text-xs text-[#78966B] mb-4">
                  {data.movieDetails}
                </p>
              )}

              <p
                className="text-xl sm:text-2xl text-[#49634B] mb-6"
                style={{ fontFamily: "'Dancing Script', cursive" }}
              >
                &ldquo;{data.caption}&rdquo;
              </p>

              <a
                href={data.spotifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2.5 px-6 py-3 rounded-full bg-[#49634B] text-[#FAF8F0] text-sm font-medium shadow-md hover:bg-[#3B523D] transition"
              >
                <span>{data.buttonText}</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            {/* Right Side: High-Contrast Scannable Spotify QR Code */}
            <div className="md:col-span-5 flex flex-col items-center justify-center bg-white/90 rounded-2xl p-6 border border-[#A8B99A]/60 shadow-sm text-center">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#49634B] mb-3">
                <QrCode className="w-4 h-4 text-[#78966B]" />
                <span>Spotify Track QR</span>
              </div>

              <SpotifyQRCode value={data.spotifyUrl} size={200} />

              <p className="text-xs text-[#354638]/85 mt-4 max-w-[220px] leading-relaxed">
                {data.scanInstruction}
              </p>
            </div>
          </div>
          <iframe
            title="Asku Laska - Official Spotify Player"
            style={{ borderRadius: '16px' }}
            src={data.spotifyEmbedUrl}
            width="100%"
            height="152"
            frameBorder="0"
            allowFullScreen
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            className="mt-8"
          />
        </motion.div>
      </div>
    </section>
  );
}
