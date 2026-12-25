import { useState } from 'react';
import Navbar from './components/Navbar';
import Snowfall from './components/Snowfall';
import Hero from './components/Hero';
import FriendshipTimeline from './components/FriendshipTimeline';
import MemoryGallery from './components/MemoryGallery';
import SnowWorld from './components/SnowWorld';
import ChristmasWish from './components/ChristmasWish';
import SpecialMessage from './components/SpecialMessage';
import ChristmasGift from './components/ChristmasGift';
import FinalSection from './components/FinalSection';
import MusicPlayer from './components/MusicPlayer';
import { soundEngine } from './utils/sound';

export default function App() {
  const [burstKey, setBurstKey] = useState(0);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  const triggerSnowBurst = () => {
    setBurstKey((prev) => prev + 1);
  };

  const handleToggleMusic = () => {
    if (isMusicPlaying) {
      soundEngine.stopMusic();
      setIsMusicPlaying(false);
    } else {
      soundEngine.startMusic();
      setIsMusicPlaying(true);
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden">
      {/* Continuous Multi-Layer Snowfall */}
      <Snowfall burstKey={burstKey} />

      {/* Top Navigation & Progressive Scroll Lights */}
      <Navbar />

      {/* Main Experience */}
      <main>
        <Hero onTriggerSnowBurst={triggerSnowBurst} />
        <FriendshipTimeline />
        <MemoryGallery />
        <SnowWorld onTriggerSnowBurst={triggerSnowBurst} />
        <ChristmasWish onTriggerSnowBurst={triggerSnowBurst} />
        <SpecialMessage />
        <ChristmasGift onTriggerSnowBurst={triggerSnowBurst} />
      </main>

      {/* Final Virtual Hug & Footer */}
      <FinalSection onTriggerSnowBurst={triggerSnowBurst} />

      {/* Floating Music Control & Scroll-to-Top */}
      <MusicPlayer
        isMusicPlaying={isMusicPlaying}
        onToggleMusic={handleToggleMusic}
      />
    </div>
  );
}
