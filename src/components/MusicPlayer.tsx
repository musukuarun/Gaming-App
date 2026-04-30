import { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Music } from 'lucide-react';
import { TRACKS } from '../constants';

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play();
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);
  
  const skipNext = () => {
    setIsPlaying(false);
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setTimeout(() => setIsPlaying(true), 100);
  };

  const skipPrev = () => {
    setIsPlaying(false);
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setTimeout(() => setIsPlaying(true), 100);
  };

  return (
    <div className="bg-gray-950 p-6 border-4 border-neon-magenta shadow-[0_0_15px_rgba(255,0,255,0.5)] text-neon-magenta w-full max-w-md">
      <div className="flex items-center gap-4 mb-4">
        <div className="p-3 bg-neon-magenta/20 text-neon-cyan">
            <Music size={24}/>
        </div>
        <div>
            <h2 className="font-bold text-sm">NOW_PLAYING</h2>
            <p className="text-neon-cyan font-mono text-xs mt-1">{TRACKS[currentTrackIndex].title}</p>
        </div>
      </div>
      
      <audio ref={audioRef} src={TRACKS[currentTrackIndex].url} />
      
      <div className="flex justify-center items-center gap-6 mt-4">
        <button onClick={skipPrev} className="text-neon-magenta hover:text-neon-cyan transition-colors"><SkipBack /></button>
        <button onClick={togglePlay} className="p-4 bg-neon-cyan text-black hover:bg-neon-magenta transition-colors">
          {isPlaying ? <Pause /> : <Play />}
        </button>
        <button onClick={skipNext} className="text-neon-magenta hover:text-neon-cyan transition-colors"><SkipForward /></button>
      </div>
    </div>
  );
  }
}, [currentTrackIndex]);
