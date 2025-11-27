
import React, { useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { Sky, MapControls, ContactShadows } from '@react-three/drei';
import { VoxelGrid } from './Voxels';
import { NPCManager } from './NPCs';
import { useGameStore } from '../../store/gameStore';
import { GRID_SIZE } from '../../types';

export const Scene: React.FC = () => {
  const generateWorld = useGameStore((state) => state.generateWorld);

  useEffect(() => {
    generateWorld('normal');
  }, [generateWorld]);

  return (
    <div className="w-full h-full bg-slate-900">
      <Canvas shadows camera={{ position: [GRID_SIZE, GRID_SIZE, GRID_SIZE], fov: 35 }}>
        <Sky sunPosition={[100, 20, 100]} />
        <ambientLight intensity={0.7} />
        <directionalLight 
            position={[50, 80, 25]} 
            intensity={1.5} 
            castShadow 
            shadow-mapSize={[2048, 2048]}
        >
            <orthographicCamera attach="shadow-camera" args={[-80, 80, 80, -80]} />
        </directionalLight>

        <group position={[-GRID_SIZE / 2, 0, -GRID_SIZE / 2]}>
             <VoxelGrid />
             <NPCManager />
        </group>
        
        {/* Ground plane for shadows below the voxels */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1, 0]} receiveShadow>
            <planeGeometry args={[400, 400]} />
            <shadowMaterial opacity={0.3} />
        </mesh>

        <ContactShadows position={[0, -0.1, 0]} opacity={0.4} scale={150} blur={2.5} far={10} />
        
        <MapControls 
            enableDamping 
            dampingFactor={0.05} 
            minDistance={20} 
            maxDistance={150} 
            maxPolarAngle={Math.PI / 2.1} 
        />
      </Canvas>
    </div>
  );
};
