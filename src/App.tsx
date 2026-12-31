import React, { useCallback, useEffect, useRef, useState } from 'react';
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
import { FinaleSection } from './components/FinaleSection';
import { YouTubeBgmHandle, YouTubeBgmPlayer } from './components/YouTubeBgmPlayer';

export const App: React.FC = () => {
  const [introStarted, setIntroStarted] = useState(false);
  const [introDone, setIntroDone] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const ytBgmRef = useRef<YouTubeBgmHandle | null>(null);
  const ytFailedRef = useRef(false);
  const wantsMusicRef = useRef(false);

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

  const startMusic = useCallback(async (): Promise<boolean> => {
    wantsMusicRef.current = true;
    if (!ytFailedRef.current && ytBgmRef.current) {
      const ok = ytBgmRef.current.play();
      if (ok) {
        setIsMusicPlaying(true);
        return true;
      }
    }
    const started = await weddingAudio.play(weddingData.media.musicTrack);
    setIsMusicPlaying(started);
    return started;
  }, []);

  const stopMusic = useCallback(() => {
    wantsMusicRef.current = false;
    ytBgmRef.current?.pause();
    weddingAudio.pause();
    setIsMusicPlaying(false);
  }, []);

  const handleYouTubeUnavailable = useCallback(() => {
    ytFailedRef.current = true;
    if (wantsMusicRef.current) {
      void weddingAudio.play(weddingData.media.musicTrack).then((started) => {
        setIsMusicPlaying(started);
      });
    }
  }, []);

  const handleUnfoldStart = () => {
    setIntroStarted(true);
    void startMusic();
  };

  const handleToggleAudio = () => {
    if (isMusicPlaying) {
      stopMusic();
    } else {
      void startMusic();
    }
  };

  return (
    <div className="invitation-page">
      {/* Hidden YouTube BGM player: Madhaniya (0:50 to 2:00 seamless loop) */}
      <YouTubeBgmPlayer
        ref={ytBgmRef}
        videoId={weddingData.bgm.youtubeVideoId}
        startSeconds={weddingData.bgm.startSeconds}
        endSeconds={weddingData.bgm.endSeconds}
        onPlayStateChange={setIsMusicPlaying}
        onUnavailable={handleYouTubeUnavailable}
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
        <FinaleSection />
      </main>

      {introDone && <FloatingPetals />}
      {introDone && <AudioToggle isPlaying={isMusicPlaying} onToggle={handleToggleAudio} />}
    </div>
  );
};

export default App;
