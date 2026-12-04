import React, { useState, useRef, useEffect } from 'react';
import { getAssetUrl } from '../utils/assets';

export const EnvelopeOverlay = ({
  entryBase = '/entry/21/mobile',
  onOpen,
  musicRef,
  promptText = 'Tap the seal to open',
}) => {
  const [opening, setOpening] = useState(false);
  const [showPoster, setShowPoster] = useState(true);
  const [posterFailed, setPosterFailed] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  const videoRef = useRef(null);
  const playingRef = useRef(false);
  const clickedRef = useRef(false);
  const timeoutRef = useRef(null);

  const clearFallbackTimer = () => {
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearFallbackTimer();
  }, []);

  const videoSrc = getAssetUrl(`${entryBase}.mp4`);
  const posterSrc = getAssetUrl(`${entryBase}.png`);

  const handleOpen = async () => {
    if (clickedRef.current) return;
    clickedRef.current = true;
    setOpening(true);
    musicRef?.current?.();

    const video = videoRef.current;
    if (!video || video.error || video.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) {
      onOpen();
      return;
    }

    timeoutRef.current = window.setTimeout(() => {
      timeoutRef.current = null;
      if (!playingRef.current) {
        onOpen();
      }
    }, 4000);

    try {
      await video.play();
    } catch {
      clearFallbackTimer();
      onOpen();
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center cursor-pointer bg-[#a8a28a] select-none"
      onClick={handleOpen}
      role="button"
      tabIndex={0}
      aria-label={promptText}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleOpen();
        }
      }}
    >
      <video
        ref={videoRef}
        src={videoSrc}
        className="absolute inset-0 object-cover w-full h-full pointer-events-none"
        playsInline
        muted
        preload="auto"
        onLoadedData={() => setVideoReady(true)}
        onPlaying={() => {
          playingRef.current = true;
          clearFallbackTimer();
          setVideoReady(true);
          setShowPoster(false);
        }}
        onEnded={() => {
          clearFallbackTimer();
          onOpen();
        }}
      />

      {showPoster && (
        <img
          src={posterSrc}
          alt="Wedding Invitation Envelope"
          onError={() => {
            setShowPoster(false);
            setPosterFailed(true);
          }}
          className="absolute inset-0 object-cover w-full h-full pointer-events-none"
          aria-hidden="true"
        />
      )}

      <div
        className={`absolute bottom-8 transition-opacity duration-2000 ${
          opening ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <p className="font-body text-xs tracking-[0.2em] uppercase text-envelope-foreground z-[100] animate-gentle-float">
          {posterFailed && !videoReady ? 'Tap to open' : promptText}
        </p>
      </div>
    </div>
  );
};
