import React, { useEffect, useState } from 'react';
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
  const [introDone, setIntroDone] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  // Lock page scroll until the royal intro gate finishes unfolding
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

  const handleUnfoldStart = async () => {
    const started = await weddingAudio.play(weddingData.media.musicTrack);
    setIsMusicPlaying(started);
  };

  const handleToggleAudio = async () => {
    const nowPlaying = await weddingAudio.toggle(weddingData.media.musicTrack);
    setIsMusicPlaying(nowPlaying);
  };

  return (
    <div className="invitation-page">
      {!introDone && (
        <IntroGate
          onUnfoldStart={handleUnfoldStart}
          onComplete={() => setIntroDone(true)}
        />
      )}

      <main className="invitation-shell">
        <HeroSection />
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
