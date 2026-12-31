import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { weddingData } from '../data/weddingData';
import { LotusCrest, LotusDivider } from './Ornaments';

interface HeroSectionProps {
  primeVideo?: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ primeVideo = false }) => {
  const trackRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const targetTimeRef = useRef(0);
  const currentTimeRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Prime video decoding on user tap so mobile Safari allows smooth scroll scrubbing
  useEffect(() => {
    if (!primeVideo) return;
    const video = videoRef.current;
    if (!video) return;

    const prime = async () => {
      try {
        video.muted = true;
        await video.play();
        video.pause();
        video.currentTime = 0;
      } catch {
        // Browser will still allow scrubbing once metadata loads
      }
    };
    void prime();
  }, [primeVideo]);

  // Smooth scroll-driven scrubbing of hero-boat.mp4
  useEffect(() => {
    const updateTargetFromScroll = () => {
      const track = trackRef.current;
      const video = videoRef.current;
      if (!track) return;

      const rect = track.getBoundingClientRect();
      const scrollableDistance = Math.max(track.offsetHeight - window.innerHeight, 1);
      const scrolled = Math.min(Math.max(-rect.top, 0), scrollableDistance);
      const progress = scrolled / scrollableDistance;

      setScrollProgress(progress);

      if (video && video.duration && Number.isFinite(video.duration)) {
        const maxTime = Math.max(video.duration - 0.05, 0);
        targetTimeRef.current = progress * maxTime;
      }
    };

    const tick = () => {
      const video = videoRef.current;
      if (video && video.readyState >= 2 && video.duration && Number.isFinite(video.duration)) {
        const diff = targetTimeRef.current - currentTimeRef.current;
        if (Math.abs(diff) > 0.008) {
          currentTimeRef.current += diff * 0.16;
          if (!video.seeking) {
            try {
              video.currentTime = currentTimeRef.current;
            } catch {
              // Ignore transient seek exceptions while buffering
            }
          }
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

  const hintOpacity = Math.max(0, 1 - scrollProgress * 4.5);

  return (
    <section id="hero" ref={trackRef} className="hero-scroll-track">
      <div className="hero-sticky-stage">
        <video
          ref={videoRef}
          src={`${weddingData.media.heroBoatVideo}#t=0.001`}
          poster={weddingData.media.heroBg}
          className="hero-boat-video"
          playsInline
          muted
          preload="auto"
          controlsList="nodownload noplaybackrate"
          disablePictureInPicture
          disableRemotePlayback
          draggable={false}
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
          href="#countdown"
          className="hero-scroll-hint"
          aria-label="Scroll to sail and view countdown"
          style={{ opacity: hintOpacity, pointerEvents: hintOpacity < 0.05 ? 'none' : 'auto' }}
        >
          <span>Scroll</span>
          <ChevronDown size={16} />
        </a>
      </div>
    </section>
  );
};
