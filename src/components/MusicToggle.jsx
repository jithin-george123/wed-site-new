import React, { useState, useRef, useEffect } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { getAssetUrl } from '../utils/assets';

export const MusicToggle = ({ src = '/music/love-story-violin.mp3', musicRef }) => {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = new Audio(getAssetUrl(src));
    audio.loop = true;
    audioRef.current = audio;

    if (musicRef) {
      musicRef.current = async () => {
        if (audioRef.current) {
          try {
            await audioRef.current.play();
            setPlaying(true);
          } catch {
            // Browser autoplay blocked until manual click
          }
        }
      };
    }

    return () => {
      audio.pause();
      if (musicRef) musicRef.current = null;
    };
  }, [src, musicRef]);

  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden && audioRef.current) {
        audioRef.current.pause();
        setPlaying(false);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
      return;
    }
    try {
      await audio.play();
      setPlaying(true);
    } catch {
      setPlaying(false);
    }
  };

  return (
    <button
      type="button"
      onClick={toggleMusic}
      className="fixed bottom-4 right-4 z-50 w-12 h-12 rounded-full bg-c3 text-c4 flex items-center justify-center shadow-lg hover:bg-c0 transition-colors cursor-pointer"
      aria-label={playing ? 'Mute music' : 'Play music'}
      title={playing ? 'Pause music' : 'Play music'}
    >
      {playing ? <Volume2 size={20} /> : <VolumeX size={20} />}
    </button>
  );
};
