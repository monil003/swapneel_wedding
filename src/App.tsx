import React, { useEffect, useRef, useState } from 'react';
import { weddingData } from './data/weddingData';
import { weddingAudio } from './utils/audioEngine';
import { IntroGate } from './components/IntroGate';
import { FloatingPetals } from './components/FloatingPetals';
import { AudioToggle } from './components/AudioToggle';
import { HeroSection } from './components/HeroSection';
import { CountdownSection } from './components/CountdownSection';
import { EventScheduleSection } from './components/EventScheduleSection';
import { VenueSection } from './components/VenueSection';
import { InvitationScrollSection } from './components/InvitationScrollSection';
import { RsvpSection } from './components/RsvpSection';
import { FooterSection } from './components/FooterSection';

export const App: React.FC = () => {
  const [introStarted, setIntroStarted] = useState(false);
  const [introDone, setIntroDone] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const bgmVideoRef = useRef<HTMLVideoElement | null>(null);
  const usingBgmVideoRef = useRef(false);

  // Lock page scroll until the intro ribbon gate finishes unfolding
  useEffect(() => {
    if (!introDone) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [introDone]);

  const startMusic = async (): Promise<boolean> => {
    const bgmEl = bgmVideoRef.current;
    if (bgmEl && bgmEl.error === null) {
      try {
        bgmEl.volume = 0.55;
        await bgmEl.play();
        usingBgmVideoRef.current = true;
        return true;
      } catch {
        // File may not exist yet or playback blocked; fall back to ambient engine
      }
    }
    usingBgmVideoRef.current = false;
    return weddingAudio.play(weddingData.media.musicTrack);
  };

  const stopMusic = () => {
    if (usingBgmVideoRef.current && bgmVideoRef.current) {
      bgmVideoRef.current.pause();
    }
    weddingAudio.pause();
  };

  const handleUnfoldStart = async () => {
    setIntroStarted(true);
    const started = await startMusic();
    setIsMusicPlaying(started);
  };

  const handleToggleAudio = async () => {
    if (isMusicPlaying) {
      stopMusic();
      setIsMusicPlaying(false);
    } else {
      const started = await startMusic();
      setIsMusicPlaying(started);
    }
  };

  return (
    <div className="invitation-page">
      {/* Hidden looping BGM video element matching reference structure */}
      <video
        ref={bgmVideoRef}
        src={weddingData.media.bgmVideo}
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        style={{
          position: 'fixed',
          width: '1px',
          height: '1px',
          opacity: 0.001,
          pointerEvents: 'none',
          zIndex: -1,
        }}
      />

      {!introDone && (
        <IntroGate
          onUnfoldStart={handleUnfoldStart}
          onComplete={() => setIntroDone(true)}
        />
      )}

      <main className="invitation-shell">
        <HeroSection primeVideo={introStarted} />
        <CountdownSection />
        <EventScheduleSection />
        <VenueSection />
        <InvitationScrollSection />
        <RsvpSection />
        <FooterSection />
      </main>

      {introDone && <FloatingPetals />}
      {introDone && <AudioToggle isPlaying={isMusicPlaying} onToggle={handleToggleAudio} />}
    </div>
  );
};

export default App;
