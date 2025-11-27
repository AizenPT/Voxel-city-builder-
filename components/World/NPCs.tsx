import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGameStore } from '../../store/gameStore';
import * as THREE from 'three';

export const NPCManager: React.FC = () => {
  const npcs = useGameStore((state) => state.npcs);
  const voxels = useGameStore((state) => state.voxels);
  const updateNPCs = useGameStore((state) => state.updateNPCs);

  useFrame((state, delta) => {
    updateNPCs(delta);
  });

  return (
    <group>
      {npcs.map((npc) => {
          const key = `${Math.round(npc.x)},${Math.round(npc.z)}`;
          const voxel = voxels[key];
          // Voxel center is at voxel.y
          // Top surface is at voxel.y + 0.5
          const baseY = voxel ? voxel.y + 0.5 : 0.5;
          
          return (
            <group key={npc.id} position={[npc.x, baseY, npc.z]}> 
               <NPCModel />
            </group>
          );
      })}
    </group>
  );
};

const NPCModel = () => {
    const ref = useRef<THREE.Group>(null);
    useFrame(({ clock }) => {
        if (ref.current) {
            // Simple bobbing
            ref.current.position.y = Math.sin(clock.getElapsedTime() * 15) * 0.05; 
            
            // Walk wobble
            ref.current.rotation.z = Math.sin(clock.getElapsedTime() * 10) * 0.05;
        }
    });

    return (
        <group ref={ref}>
            {/* Body roughly 0.4 center, 0.25 height -> 0.275 to 0.525 */}
            <mesh position={[0, 0.4, 0]} castShadow>
                <boxGeometry args={[0.25, 0.25, 0.25]} />
                <meshStandardMaterial color="#fca5a5" /> 
            </mesh>
            {/* Legs roughly 0.125 center, 0.3 height -> -0.025 to 0.275 */}
            <mesh position={[0, 0.125, 0]} castShadow>
                <boxGeometry args={[0.2, 0.3, 0.15]} />
                <meshStandardMaterial color="#3b82f6" /> 
            </mesh>
        </group>
    )
}