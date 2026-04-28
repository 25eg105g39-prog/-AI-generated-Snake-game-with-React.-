import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, Music } from 'lucide-react';

const tracks = [
  { id: 1, title: 'AI Neon Pulse', artist: 'Neural Beats', url: '' },
  { id: 2, title: 'Synthwave Glitch', artist: 'CyberCore', url: '' },
  { id: 3, title: 'Quantum Bass', artist: 'DataFlow', url: '' },
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current?.pause();
    } else {
      audioRef.current?.play();
    }
    setIsPlaying(!isPlaying);
  };

  const skipTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % tracks.length);
    setIsPlaying(false);
  };

  return (
    <div className="bg-black p-6 border-2 border-magenta-500 shadow-[0_0_15px_#ff00ff] glitch-effect">
      <div className="flex items-center gap-4 mb-4">
        <div className="bg-magenta-950 p-3 rounded-full text-magenta-400 border border-magenta-500">
          <Music size={24} />
        </div>
        <div>
          <h3 className="font-semibold text-white uppercase">{tracks[currentTrackIndex].title}</h3>
          <p className="text-cyan-400 text-sm font-sans">{tracks[currentTrackIndex].artist}</p>
        </div>
      </div>
      <div className="flex justify-center gap-6">
        <button onClick={togglePlay} className="text-cyan-400 hover:text-white transition-colors">
          {isPlaying ? <Pause size={32} /> : <Play size={32} />}
        </button>
        <button onClick={skipTrack} className="text-cyan-400 hover:text-white transition-colors">
          <SkipForward size={32} />
        </button>
      </div>
      <audio ref={audioRef} src={tracks[currentTrackIndex].url} onEnded={skipTrack} />
    </div>
  );
}
