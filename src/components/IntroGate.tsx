import React, { useRef, useState } from 'react';
import { Play } from 'lucide-react';
import { weddingData } from '../data/weddingData';

interface IntroGateProps {
  onUnfoldStart: () => void;
  onComplete: () => void;
}

export const IntroGate: React.FC<IntroGateProps> = ({ onUnfoldStart, onComplete }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFading, setIsFading] = useState(false);
  const finishedRef = useRef(false);

  const finishIntro = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setIsFading(true);
    window.setTimeout(() => {
      onComplete();
    }, 820);
  };

  const handleTap = async () => {
    if (isPlaying) return;
    setIsPlaying(true);
    onUnfoldStart();

    const video = videoRef.current;
    if (!video) {
      finishIntro();
      return;
    }

    try {
      video.currentTime = 0;
      await video.play();
    } catch {
      try {
        video.muted = true;
        await video.play();
      } catch {
        window.setTimeout(finishIntro, 900);
      }
    }
  };

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || !video.duration) return;
    if (video.duration - video.currentTime <= 0.35) {
      finishIntro();
    }
  };

  return (
    <div className={`intro-gate-overlay ${isFading ? 'is-fading' : ''}`}>
      <div className="intro-gate-frame">
        <video
          ref={videoRef}
          src={weddingData.media.introVideo}
          poster={weddingData.media.introPoster}
          className="intro-video"
          playsInline
          preload="auto"
          controlsList="nodownload noplaybackrate"
          disablePictureInPicture
          disableRemotePlayback
          draggable={false}
          onTimeUpdate={handleTimeUpdate}
          onEnded={finishIntro}
          onError={() => {
            if (isPlaying) finishIntro();
          }}
        />
        <button
          type="button"
          className={`intro-tap-hitarea ${isPlaying ? 'is-playing' : ''}`}
          aria-label="Tap to open wedding invitation"
          onClick={handleTap}
        >
          <span className="intro-tap-ring" aria-hidden="true">
            <Play
              width={22}
              height={22}
              fill="currentColor"
              stroke="currentColor"
              strokeWidth={2}
              style={{ marginLeft: '3px' }}
            />
          </span>
          <span className="intro-tap-pill intro-tap-animate">Tap To Unfold Invitation</span>
        </button>

        {isPlaying && !isFading && (
          <button type="button" className="intro-skip-btn" onClick={finishIntro}>
            Skip
          </button>
        )}
      </div>
    </div>
  );
};
