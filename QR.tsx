import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Leaf, Heart, Mail, MailOpen, Music, Play, Pause, Volume2, VolumeX,
  ExternalLink, X, ArrowUp, Camera, Sparkles, Check, Disc,
  ChevronDown, Menu, QrCode, Edit3, Eye, RotateCcw
} from 'lucide-react';

const QRCodeGenerator = (() => {
  // Galois Field GF(256) lookup tables for Reed-Solomon error correction
  const EXP = new Array(512);
  const LOG = new Array(256);
  let x = 1;
  for (let i = 0; i < 255; i++) {
    EXP[i] = x;
    LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];

  const gfMul = (a, b) => (a === 0 || b === 0 ? 0 : EXP[LOG[a] + LOG[b]]);

  const getGeneratorPoly = (degree) => {
    let poly = [1];
    for (let i = 0; i < degree; i++) {
      const next = new Array(poly.length + 1).fill(0);
      for (let j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], EXP[i]);
      }
      poly = next;
    }
    return poly;
  };

  const computeEC = (data, ecLen) => {
    const gen = getGeneratorPoly(ecLen);
    const res = new Array(ecLen).fill(0);
    for (let i = 0; i < data.length; i++) {
      const factor = data[i] ^ res[0];
      res.shift();
      res.push(0);
      for (let j = 0; j < ecLen; j++) {
        res[j] ^= gfMul(gen[j + 1], factor);
      }
    }
    return res;
  };

  // Version 4-L (33x33 modules, capacity 78 bytes, 80 data codewords, 20 EC codewords)
  // Fits a Spotify track URL in the Version 4-L matrix.
  function generateMatrix(text) {
    const version = 4;
    const size = 17 + version * 4; // 33x33
    const modules = Array.from({ length: size }, () => Array(size).fill(null));
    const isFunction = Array.from({ length: size }, () => Array(size).fill(false));

    const setFunc = (r, c, val) => {
      if (r >= 0 && r < size && c >= 0 && c < size) {
        modules[r][c] = val;
        isFunction[r][c] = true;
      }
    };

    // Finder patterns + separators
    const addFinder = (row, col) => {
      for (let r = -1; r <= 7; r++) {
        for (let c = -1; c <= 7; c++) {
          const inOuter = r >= 0 && r <= 6 && c >= 0 && c <= 6;
          const inInner = r >= 2 && r <= 4 && c >= 2 && c <= 4;
          const onBorder = r === 0 || r === 6 || c === 0 || c === 6;
          setFunc(row + r, col + c, inOuter && (onBorder || inInner));
        }
      }
    };
    addFinder(0, 0);
    addFinder(0, size - 7);
    addFinder(size - 7, 0);

    // Alignment pattern for Version 4 at (26, 26)
    const alignCenter = 26;
    for (let r = -2; r <= 2; r++) {
      for (let c = -2; c <= 2; c++) {
        const val = Math.max(Math.abs(r), Math.abs(c)) !== 1;
        setFunc(alignCenter + r, alignCenter + c, val);
      }
    }

    // Timing patterns
    for (let i = 8; i < size - 8; i++) {
      if (!isFunction[6][i]) setFunc(6, i, i % 2 === 0);
      if (!isFunction[i][6]) setFunc(i, 6, i % 2 === 0);
    }

    // Dark module & reserve format info areas
    setFunc(size - 8, 8, true);
    for (let i = 0; i < 9; i++) {
      if (!isFunction[8][i]) setFunc(8, i, false);
      if (!isFunction[i][8]) setFunc(i, 8, false);
    }
    for (let i = 0; i < 8; i++) {
      if (!isFunction[8][size - 1 - i]) setFunc(8, size - 1 - i, false);
      if (!isFunction[size - 1 - i][8]) setFunc(size - 1 - i, 8, false);
    }

    // Encode byte data into 80 data codewords (Version 4-L)
    const bytes = Array.from(new TextEncoder().encode(text));
    const bits = [];
    const pushBits = (val, len) => {
      for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
    };

    pushBits(0b0100, 4); // Byte mode
    pushBits(bytes.length, 8);
    bytes.forEach((b) => pushBits(b, 8));
    pushBits(0, Math.min(4, 80 * 8 - bits.length));
    while (bits.length % 8 !== 0) bits.push(0);

    const dataCodewords = [];
    for (let i = 0; i < bits.length; i += 8) {
      let byte = 0;
      for (let j = 0; j < 8; j++) byte = (byte << 1) | bits[i + j];
      dataCodewords.push(byte);
    }
    const pads = [0xec, 0x11];
    let padIdx = 0;
    while (dataCodewords.length < 80) {
      dataCodewords.push(pads[padIdx % 2]);
      padIdx++;
    }

    const ecCodewords = computeEC(dataCodewords, 20);
    const allCodewords = [...dataCodewords, ...ecCodewords];
    const allBits = [];
    allCodewords.forEach((cw) => pushBits.call(null, cw, 8));
    // Re-build allBits cleanly
    allBits.length = 0;
    for (const cw of allCodewords) {
      for (let i = 7; i >= 0; i--) allBits.push((cw >> i) & 1);
    }

    // Place data bits in zigzag columns with Mask 0 ((r + c) % 2 === 0)
    let bitIdx = 0;
    let upward = true;
    for (let right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let vert = 0; vert < size; vert++) {
        const r = upward ? size - 1 - vert : vert;
        for (let lr = 0; lr < 2; lr++) {
          const c = right - lr;
          if (!isFunction[r][c]) {
            const bit = bitIdx < allBits.length ? allBits[bitIdx++] : 0;
            const mask = (r + c) % 2 === 0 ? 1 : 0;
            modules[r][c] = (bit ^ mask) === 1;
          }
        }
      }
      upward = !upward;
    }

    // Format info for Error Correction L (01) + Mask 0 (000) -> 15-bit BCH: 111011111000100
    const formatBits = [1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 0, 0, 1, 0, 0];
    const coords1 = [
      [8, 0], [8, 1], [8, 2], [8, 3], [8, 4], [8, 5], [8, 7], [8, 8],
      [7, 8], [5, 8], [4, 8], [3, 8], [2, 8], [1, 8], [0, 8]
    ];
    const coords2 = [
      [size - 1, 8], [size - 2, 8], [size - 3, 8], [size - 4, 8],
      [size - 5, 8], [size - 6, 8], [size - 7, 8], [8, size - 8],
      [8, size - 7], [8, size - 6], [8, size - 5], [8, size - 4],
      [8, size - 3], [8, size - 2], [8, size - 1]
    ];
    for (let i = 0; i < 15; i++) {
      const bit = formatBits[i] === 1;
      modules[coords1[i][0]][coords1[i][1]] = bit;
      modules[coords2[i][0]][coords2[i][1]] = bit;
    }

    return modules;
  }

  return { generateMatrix };
})();

export function SpotifyQRCode({ value, size = 210 }) {
  const matrix = React.useMemo(() => QRCodeGenerator.generateMatrix(value), [value]);
  const count = matrix.length;
  const quietZone = 3;
  const total = count + quietZone * 2;

  return (
    <div
      className="inline-flex max-w-full flex-col items-center justify-center rounded-2xl bg-white p-3 shadow-sm border border-[#A8B99A]/40"
      role="img"
      aria-label={`Scannable QR Code for ${value}`}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${total} ${total}`}
        className="block h-auto w-full max-w-[200px] rounded-lg"
        shapeRendering="crispEdges"
      >
        <rect x="0" y="0" width={total} height={total} fill="#FFFFFF" />
        {matrix.map((row, r) =>
          row.map((cell, c) =>
            cell ? (
              <rect
                key={`${r}-${c}`}
                x={c + quietZone}
                y={r + quietZone}
                width={1}
                height={1}
                fill="#1E2D21"
              />
            ) : null
          )
        )}
      </svg>
    </div>
  );
}
