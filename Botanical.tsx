import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Leaf, Heart, Mail, MailOpen, Music, Play, Pause, Volume2, VolumeX,
  ExternalLink, X, ArrowUp, Camera, Sparkles, Check, Disc,
  ChevronDown, Menu, QrCode, Edit3, Eye, RotateCcw
} from 'lucide-react';

export const BotanicalSprig = ({ className = "w-24 h-24 text-[#78966B]" }) => (
  <svg
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M18 102C42 78 68 50 100 18"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M42 78C32 62 34 45 48 38C54 52 52 68 42 78Z"
      fill="currentColor"
      fillOpacity="0.22"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    <path
      d="M44 76C58 84 74 82 82 68C68 62 54 64 44 76Z"
      fill="currentColor"
      fillOpacity="0.18"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    <path
      d="M66 54C56 40 58 25 70 18C76 30 74 44 66 54Z"
      fill="currentColor"
      fillOpacity="0.25"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    <path
      d="M68 52C82 60 96 58 102 45C90 39 77 41 68 52Z"
      fill="currentColor"
      fillOpacity="0.2"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    <circle cx="101" cy="17" r="3" fill="currentColor" fillOpacity="0.5" />
  </svg>
);

export const BotanicalFlower = ({ className = "w-12 h-12 text-[#78966B]" }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M32 10C36 18 36 24 32 30C28 24 28 18 32 10Z"
      fill="currentColor"
      fillOpacity="0.25"
      stroke="currentColor"
      strokeWidth="1.4"
    />
    <path
      d="M32 54C36 46 36 40 32 34C28 40 28 46 32 54Z"
      fill="currentColor"
      fillOpacity="0.25"
      stroke="currentColor"
      strokeWidth="1.4"
    />
    <path
      d="M10 32C18 28 24 28 30 32C24 36 18 36 10 32Z"
      fill="currentColor"
      fillOpacity="0.25"
      stroke="currentColor"
      strokeWidth="1.4"
    />
    <path
      d="M54 32C46 28 40 28 34 32C40 36 46 36 54 32Z"
      fill="currentColor"
      fillOpacity="0.25"
      stroke="currentColor"
      strokeWidth="1.4"
    />
    <circle cx="32" cy="32" r="4.5" fill="#A8B99A" stroke="currentColor" strokeWidth="1.4" />
  </svg>
);

const LEAF_PARTICLES = [
  { id: 1, left: '6%', size: 22, duration: 16, delay: 0, drift: 26, rotate: 35 },
  { id: 2, left: '19%', size: 16, duration: 20, delay: 3, drift: -22, rotate: -45 },
  { id: 3, left: '34%', size: 24, duration: 18, delay: 6, drift: 30, rotate: 60 },
  { id: 4, left: '52%', size: 18, duration: 22, delay: 2, drift: -28, rotate: -30 },
  { id: 5, left: '68%', size: 20, duration: 17, delay: 5, drift: 20, rotate: 40 },
  { id: 6, left: '83%', size: 15, duration: 21, delay: 1, drift: -24, rotate: -55 },
  { id: 7, left: '92%', size: 22, duration: 19, delay: 4, drift: 18, rotate: 25 }
];

export function FloatingLeaves() {
  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
      aria-hidden="true"
    >
      {LEAF_PARTICLES.map((leaf) => (
        <motion.div
          key={leaf.id}
          initial={{ y: -60, x: 0, opacity: 0, rotate: 0 }}
          animate={{
            y: ['0vh', '108vh'],
            x: [0, leaf.drift, -leaf.drift * 0.6, 0],
            opacity: [0, 0.42, 0.38, 0],
            rotate: [0, leaf.rotate, -leaf.rotate * 0.5, leaf.rotate]
          }}
          transition={{
            duration: leaf.duration,
            repeat: Infinity,
            delay: leaf.delay,
            ease: 'linear'
          }}
          style={{ left: leaf.left, top: '-40px' }}
          className="absolute text-[#78966B]"
        >
          <svg
            width={leaf.size}
            height={leaf.size}
            viewBox="0 0 32 32"
            fill="none"
          >
            <path
              d="M27 5C15 5 6 13 5 26C18 25 26 16 27 5Z"
              fill="currentColor"
              fillOpacity="0.32"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path
              d="M6 25C12 19 18 13 25 7"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
