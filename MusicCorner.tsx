import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Music, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import reelAudioSrc from './image/ReelAudio-55568.mp3';

export function MusicCornerSection({ cornerData }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef(null);

  const handleLocalPlay = () => {
    if (!audioRef.current) return;
    if (audioRef.current.paused) {
      audioRef.current.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    } else {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  };

  const formatTime = (value) => {
    if (!Number.isFinite(value)) return '0:00';
    const minutes = Math.floor(value / 60);
    const seconds = Math.floor(value % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <section
      id="music-corner"
      className="relative z-10 py-20 px-4 sm:px-6 bg-[#FAF8F0]/85 border-y border-[#A8B99A]/30"
    >
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-10"
        >
          <h2
            className="text-3xl sm:text-4xl font-bold text-[#49634B] mb-3"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {cornerData.sectionTitle.replace(/^A Little Music Corner/, 'Music Corner')}
          </h2>
        </motion.div>

        <div className="bg-white rounded-3xl p-4 sm:p-6 border-2 border-[#A8B99A]/70 shadow-lg">
            <div className="rounded-2xl border border-[#A8B99A]/50 bg-[#FAF8F0] p-5 sm:p-6">
              <audio
                ref={audioRef}
                src={reelAudioSrc}
                preload="metadata"
                muted={isMuted}
                onTimeUpdate={(event) => {
                  const audio = event.currentTarget;
                  setProgress(audio.duration ? (audio.currentTime / audio.duration) * 100 : 0);
                }}
                onEnded={() => {
                  setIsPlaying(false);
                  setProgress(0);
                }}
              />
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 shrink-0 rounded-full bg-[#49634B] text-[#FAF8F0] flex items-center justify-center">
                  <Music className="w-6 h-6" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-[#49634B]">The song that carries what words sometimes cannot.</p>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    step="0.1"
                    value={progress}
                    onChange={(event) => {
                      const next = Number(event.target.value);
                      setProgress(next);
                      if (audioRef.current?.duration) {
                        audioRef.current.currentTime = (next / 100) * audioRef.current.duration;
                      }
                    }}
                    aria-label="Song audio progress"
                    className="mt-3 h-11 w-full accent-[#49634B]"
                  />
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <div className="text-[11px] text-[#78966B]">
                  {audioRef.current ? formatTime(audioRef.current.currentTime) : '0:00'}
                  {' / '}
                  {audioRef.current?.duration ? formatTime(audioRef.current.duration) : '--:--'}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsMuted((value) => !value)}
                    aria-label={isMuted ? 'Unmute' : 'Mute'}
                    className="w-11 h-11 rounded-full bg-[#F1F5E9] text-[#49634B] border border-[#A8B99A]/60 flex items-center justify-center"
                  >
                    {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  </button>
                  <button
                    onClick={handleLocalPlay}
                    className="inline-flex min-h-11 items-center gap-2 px-5 py-2.5 rounded-full bg-[#49634B] text-[#FAF8F0] text-sm"
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    <span>{isPlaying ? 'Pause' : 'Play'}</span>
                  </button>
                </div>
              </div>
            </div>
        </div>
      </div>
    </section>
  );
}
