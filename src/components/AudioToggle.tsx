import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';

interface AudioToggleProps {
  isPlaying: boolean;
  onToggle: () => void;
}

export const AudioToggle: React.FC<AudioToggleProps> = ({ isPlaying, onToggle }) => (
  <div className="audio-toggle-anchor">
    <button
      type="button"
      className={`audio-toggle-btn ${isPlaying ? 'is-playing' : ''}`}
      onClick={onToggle}
      aria-label={isPlaying ? 'Mute wedding music' : 'Play wedding music'}
      title={isPlaying ? 'Mute music' : 'Play music'}
    >
      {isPlaying ? <Volume2 size={21} strokeWidth={2} /> : <VolumeX size={21} strokeWidth={2} />}
    </button>
  </div>
);
