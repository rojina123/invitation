'use client';

import { createContext, useContext, useRef, useState, useCallback, useEffect } from 'react';

const AudioContextCtx = createContext(null);

export function AudioProvider({ children }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio('/assets/music.mp3');
      audioRef.current.loop = true;
      audioRef.current.volume = 0.6;
    }
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const play = useCallback(() => {
    if (audioRef.current && !hasStarted) {
      audioRef.current.play().catch(() => {});
      setIsPlaying(true);
      setHasStarted(true);
    }
  }, [hasStarted]);

  const toggleMute = useCallback(() => {
    if (audioRef.current) {
      const next = !isMuted;
      audioRef.current.muted = next;
      setIsMuted(next);
    }
  }, [isMuted]);

  return (
    <AudioContextCtx.Provider value={{ isPlaying, isMuted, hasStarted, play, toggleMute }}>
      {children}
    </AudioContextCtx.Provider>
  );
}

export function useAudio() {
  const ctx = useContext(AudioContextCtx);
  if (!ctx) throw new Error('useAudio must be used within AudioProvider');
  return ctx;
}
