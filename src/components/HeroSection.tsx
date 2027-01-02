import React, { useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';
import { weddingData } from '../data/weddingData';
import { LotusCrest, LotusDivider } from './Ornaments';

interface HeroSectionProps {
  primeVideo?: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ primeVideo = false }) => {
  const trackRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const hintRef = useRef<HTMLAnchorElement | null>(null);

  const targetTimeRef = useRef(0);
  const smoothedRateRef = useRef(1);
  const playPendingRef = useRef(false);
  const previewCapturedRef = useRef(false);
  const userActiveRef = useRef(false);
  const rafRef = useRef<number | null>(null);

  // Decode & freeze frame 1 of hero-boat.mp4 immediately on mount so there is NEVER a poster flash
  // when intro-gate.mp4 fades out into the hero section.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.defaultMuted = true;
    video.setAttribute('muted', '');
    video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', 'true');

    const preview = video.play();
    if (preview && typeof preview.catch === 'function') {
      preview.catch(() => {
        // Will decode once primeVideo triggers or scroll starts
      });
    }
  }, []);

  useEffect(() => {
    if (!primeVideo) return;
    userActiveRef.current = true;
    const video = videoRef.current;
    if (!video || previewCapturedRef.current) return;

    const prime = async () => {
      try {
        video.muted = true;
        await video.play();
        video.pause();
        video.currentTime = 0;
        previewCapturedRef.current = true;
      } catch {
        // Browser will still allow playback once ready
      }
    };
    void prime();
  }, [primeVideo]);

  const handlePreviewPlaying = () => {
    if (previewCapturedRef.current || userActiveRef.current) return;
    previewCapturedRef.current = true;
    window.requestAnimationFrame(() => {
      const video = videoRef.current;
      if (video && targetTimeRef.current < 0.03) {
        video.pause();
        try {
          video.currentTime = 0;
        } catch {
          // ignore
        }
      }
    });
  };

  // Buttery 60fps scroll-driven boat animation:
  // - Forward scrolling uses native hardware-decoded playback with smoothly damped playbackRate
  //   (zero keyframe seek stutter!).
  // - Backward scrolling pauses and smoothly interpolates currentTime without overlapping seeks.
  // - Zero React state updates on scroll so there are zero re-renders while scrolling.
  useEffect(() => {
    const updateTargetFromScroll = () => {
      const track = trackRef.current;
      const video = videoRef.current;
      if (!track) return;

      const rect = track.getBoundingClientRect();
      const scrollableDistance = Math.max(track.offsetHeight - window.innerHeight, 1);
      const scrolled = Math.min(Math.max(-rect.top, 0), scrollableDistance);
      const progress = scrolled / scrollableDistance;

      // Direct DOM update for scroll hint (zero React re-renders)
      if (hintRef.current) {
        const opacity = Math.max(0, 1 - progress * 4.5);
        hintRef.current.style.opacity = String(opacity);
        hintRef.current.style.pointerEvents = opacity < 0.05 ? 'none' : 'auto';
      }

      if (video && video.duration && Number.isFinite(video.duration)) {
        const maxTime = Math.max(video.duration - 0.06, 0);
        targetTimeRef.current = progress * maxTime;
      }
    };

    const tick = () => {
      const video = videoRef.current;

      if (video && video.readyState >= 2 && video.duration && Number.isFinite(video.duration)) {
        const target = targetTimeRef.current;
        const current = video.currentTime;
        const delta = target - current;

        if (delta > 0.025) {
          // Moving FORWARD: use native smooth hardware-decoded playback
          if (delta > 2.4 && !video.seeking) {
            // Very large fast jump (e.g. scrollbar drag): jump closer first, then glide in
            try {
              video.currentTime = Math.max(0, target - 0.25);
            } catch {
              // Ignore transient seek errors
            }
          }

          const desiredRate = Math.min(Math.max(delta * 3.8, 0.45), 3.6);
          smoothedRateRef.current += (desiredRate - smoothedRateRef.current) * 0.22;

          try {
            video.playbackRate = Number(smoothedRateRef.current.toFixed(2));
          } catch {
            // Fallback to default rate if browser clamps
          }

          if (video.paused && !playPendingRef.current) {
            playPendingRef.current = true;
            video.muted = true;
            video
              .play()
              .catch(() => {
                // Fallback seek if autoplay was somehow restricted
                if (!video.seeking) {
                  video.currentTime = current + delta * 0.18;
                }
              })
              .finally(() => {
                playPendingRef.current = false;
              });
          }
        } else if (delta < -0.03) {
          // Moving BACKWARD: pause and smoothly step backward without overlapping seeks
          if (!video.paused) {
            video.pause();
          }
          smoothedRateRef.current = 1;

          if (!video.seeking) {
            const step = Math.abs(delta) < 0.06 ? delta : delta * 0.25;
            const nextTime = Math.max(0, current + step);
            try {
              video.currentTime = nextTime;
            } catch {
              // Ignore transient seek errors
            }
          }
        } else {
          // Caught up to scroll position: settle cleanly paused on exact frame
          if (!video.paused) {
            video.pause();
          }
          smoothedRateRef.current = 0.8;
        }
      }

      rafRef.current = window.requestAnimationFrame(tick);
    };

    const onLoadedMetadata = () => {
      updateTargetFromScroll();
    };

    const video = videoRef.current;
    video?.addEventListener('loadedmetadata', onLoadedMetadata);
    window.addEventListener('scroll', updateTargetFromScroll, { passive: true });
    window.addEventListener('resize', updateTargetFromScroll);

    updateTargetFromScroll();
    rafRef.current = window.requestAnimationFrame(tick);

    return () => {
      video?.removeEventListener('loadedmetadata', onLoadedMetadata);
      window.removeEventListener('scroll', updateTargetFromScroll);
      window.removeEventListener('resize', updateTargetFromScroll);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  return (
    <section id="hero" ref={trackRef} className="hero-scroll-track">
      <div className="hero-sticky-stage">
        <video
          ref={videoRef}
          src={weddingData.media.heroBoatVideo}
          className="hero-boat-video"
          autoPlay
          playsInline
          muted
          preload="auto"
          controlsList="nodownload noplaybackrate"
          disablePictureInPicture
          disableRemotePlayback
          draggable={false}
          onPlaying={handlePreviewPlaying}
        />

        <div className="hero-vignette" aria-hidden="true" />

        <div className="hero-content">
          <LotusCrest />
          <p className="hero-blessing">{weddingData.blessing}</p>
          <LotusDivider variant="gold" />

          <div className="hero-names">
            <h1 className="hero-name">{weddingData.bride.firstName}</h1>
            <span className="hero-weds">weds</span>
            <h1 className="hero-name">{weddingData.groom.firstName}</h1>
          </div>

          <LotusDivider variant="gold" />
        </div>

        <a
          ref={hintRef}
          href="#countdown"
          className="hero-scroll-hint"
          aria-label="Scroll to sail and view countdown"
        >
          <span>Scroll</span>
          <ChevronDown size={16} />
        </a>
      </div>
    </section>
  );
};
