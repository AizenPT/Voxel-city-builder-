
import React from 'react';
import { Scene } from './components/World/Scene';
import { Toolbar } from './components/UI/Toolbar';
import { GameMenu } from './components/UI/GameMenu';

function App() {
  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* 3D World Layer */}
      <Scene />
      
      {/* UI Layers */}
      <GameMenu />
      <Toolbar />
    </div>
  );
}

export default App;
