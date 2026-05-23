'use client';

import { useState } from 'react';
import { WorldKey, worldData } from '../data/worldData';
import HomeView from './HomeView';
import WorldView from './WorldView';

const LAST_WORLD_KEY = 'taste-world-last';

export default function ClientApp() {
  const [activeWorld, setActiveWorld] = useState<WorldKey | null>(null);

  const handleSelectWorld = (key: WorldKey) => {
    setActiveWorld(key);
    try {
      localStorage.setItem(LAST_WORLD_KEY, key);
    } catch {}
  };

  const handleBack = () => {
    setActiveWorld(null);
  };

  if (activeWorld) {
    return <WorldView world={worldData[activeWorld]} onBack={handleBack} />;
  }

  return <HomeView onSelectWorld={handleSelectWorld} />;
}
