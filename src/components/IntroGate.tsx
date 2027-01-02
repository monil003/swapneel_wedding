import React, { useEffect, useRef, useState } from 'react';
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
  const userTappedRef = useRef(false);
  const previewCapturedRef = useRef(false);
  const finishedRef = useRef(false);
  const resumeCountRef = useRef(0);
  const retryTimerRef = useRef<number | null>(null);
  const stallTimerRef = useRef<number | null>(null);

  // Set iOS muted + inline attributes and kick off a 1-frame muted preview so iOS paints the real video
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.defaultMuted = true;
    video.setAttribute('muted', '');
    video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', 'true');

    // Trigger muted auto-preview so mobile Safari/Chrome decodes & displays frame 1 immediately
    const previewPlay = video.play();
    if (previewPlay && typeof previewPlay.catch === 'function') {
      previewPlay.catch(() => {
        // Low Power Mode or strict autoplay: will still play immediately on user tap
      });
    }

    return () => {
      if (retryTimerRef.current !== null) window.clearTimeout(retryTimerRef.current);
      if (stallTimerRef.current !== null) window.clearTimeout(stallTimerRef.current);
    };
  }, []);

  const clearTimers = () => {
    if (retryTimerRef.current !== null) {
      window.clearTimeout(retryTimerRef.current);
      retryTimerRef.current = null;
    }
    if (stallTimerRef.current !== null) {
      window.clearTimeout(stallTimerRef.current);
      stallTimerRef.current = null;
    }
  };

  const finishIntro = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    clearTimers();
    setIsFading(true);
    window.setTimeout(() => {
      onComplete();
    }, 780);
  };

  const pauseAfterFirstFrame = () => {
    if (userTappedRef.current || previewCapturedRef.current) return;
    previewCapturedRef.current = true;
    window.requestAnimationFrame(() => {
      const video = videoRef.current;
      if (video && !userTappedRef.current) {
        video.pause();
      }
    });
  };

  const handleTap = () => {
    if (userTappedRef.current) return;
    userTappedRef.current = true;

    const video = videoRef.current;

    // 1. Call muted video.play() synchronously inside the tap gesture FIRST
    if (video) {
      video.muted = true;
      video.defaultMuted = true;
      if (video.readyState === 0) {
        video.load();
      }
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          window.setTimeout(() => {
            if (finishedRef.current) return;
            video.muted = true;
            video.play().catch(() => {
              finishIntro();
            });
          }, 180);
        });
      }
    } else {
      finishIntro();
    }

    setIsPlaying(true);

    // 2. Start background music inside the same user tap gesture
    onUnfoldStart();

    // 3. Mobile stall watchdog
    retryTimerRef.current = window.setTimeout(() => {
      const v = videoRef.current;
      if (!v || finishedRef.current) return;
      if (v.currentTime < 0.14) {
        v.muted = true;
        v.play().catch(() => {});
      }
    }, 1600);

    stallTimerRef.current = window.setTimeout(() => {
      const v = videoRef.current;
      if (!v || finishedRef.current) return;
      if (v.currentTime < 0.14) {
        finishIntro();
      }
    }, 4200);
  };

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video) return;

    // Before the user taps, freeze right on the opening frame of the real video
    if (!userTappedRef.current) {
      if (video.currentTime > 0.02) {
        video.pause();
      }
      return;
    }

    if (!video.duration || !Number.isFinite(video.duration)) return;
    if (video.currentTime > 0.18) {
      clearTimers();
    }
    if (video.duration - video.currentTime <= 0.35) {
      finishIntro();
    }
  };

  const handlePause = () => {
    // Only auto-resume if the user already tapped to unfold (ignore our intentional frame-1 preview pause)
    const video = videoRef.current;
    if (!video || !userTappedRef.current || finishedRef.current) return;
    if (video.ended || (video.duration && video.duration - video.currentTime <= 0.4)) {
      finishIntro();
      return;
    }
    if (resumeCountRef.current < 3) {
      resumeCountRef.current += 1;
      video.muted = true;
      video.play().catch(() => {});
    }
  };

  return (
    <div className={`intro-gate-overlay ${isFading ? 'is-fading' : ''}`}>
      <div className="intro-gate-frame">
        <video
          ref={videoRef}
          src={weddingData.media.introVideo}
          className="intro-video"
          autoPlay
          muted
          playsInline
          preload="auto"
          controlsList="nodownload noplaybackrate"
          disablePictureInPicture
          disableRemotePlayback
          draggable={false}
          onPlaying={pauseAfterFirstFrame}
          onTimeUpdate={handleTimeUpdate}
          onPause={handlePause}
          onEnded={finishIntro}
          onError={() => {
            if (userTappedRef.current) finishIntro();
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
