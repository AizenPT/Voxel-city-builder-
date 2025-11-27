
import React, { useMemo, useState, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useGameStore } from '../../store/gameStore';
import { BuildingType, VoxelData, Category } from '../../types';

// --- Building Models ---

const BaseBlock = ({ color, height = 1, transparent = false, opacity = 1 }: { color: string, height?: number, transparent?: boolean, opacity?: number }) => (
    <mesh position={[0, (height - 1) / 2, 0]} receiveShadow castShadow>
        <boxGeometry args={[1, height, 1]} />
        <meshStandardMaterial color={color} transparent={transparent} opacity={opacity} roughness={0.8} />
    </mesh>
);

const TreeModel = ({ variant = 'normal' }) => (
    <group>
        <mesh position={[0, 0.5, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.2, 1, 0.2]} />
            <meshStandardMaterial color="#4E342E" />
        </mesh>
        <mesh position={[0, 0.9, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.8, 0.6, 0.8]} />
            <meshStandardMaterial color={variant === 'snow' ? '#E0F2F1' : '#2E7D32'} />
        </mesh>
        <mesh position={[0, 1.4, 0]} castShadow receiveShadow>
             <boxGeometry args={[0.6, 0.6, 0.6]} />
             <meshStandardMaterial color={variant === 'snow' ? '#E0F2F1' : '#388E3C'} />
        </mesh>
         <mesh position={[0, 1.8, 0]} castShadow receiveShadow>
             <boxGeometry args={[0.4, 0.4, 0.4]} />
             <meshStandardMaterial color={variant === 'snow' ? '#F5F5F5' : '#4CAF50'} />
        </mesh>
    </group>
);

// --- Industrial Models ---

const FactoryModel = () => (
    <group>
        <mesh position={[0, 0.5, 0]} castShadow><boxGeometry args={[0.9, 1.0, 0.9]} /><meshStandardMaterial color="#546E7A" /></mesh>
        {/* Smokestacks */}
        <mesh position={[-0.2, 1.1, -0.2]}><cylinderGeometry args={[0.1, 0.1, 0.4]} /><meshStandardMaterial color="#37474F" /></mesh>
        <mesh position={[0.2, 1.2, 0.2]}><cylinderGeometry args={[0.1, 0.1, 0.6]} /><meshStandardMaterial color="#37474F" /></mesh>
        <mesh position={[0, 0.5, 0.46]}><boxGeometry args={[0.3, 0.4, 0.05]} /><meshStandardMaterial color="#263238" /></mesh>
    </group>
);

// --- Service Models ---

const HospitalModel = () => (
    <group>
        <mesh position={[0, 0.6, 0]} castShadow><boxGeometry args={[0.9, 1.2, 0.9]} /><meshStandardMaterial color="#FFFFFF" /></mesh>
        <mesh position={[0, 0.2, 0.46]}><boxGeometry args={[0.3, 0.4, 0.05]} /><meshStandardMaterial color="#90CAF9" /></mesh>
        {/* Red Cross */}
        <mesh position={[0, 0.9, 0.46]}><boxGeometry args={[0.1, 0.3, 0.05]} /><meshStandardMaterial color="red" /></mesh>
        <mesh position={[0, 0.9, 0.46]}><boxGeometry args={[0.3, 0.1, 0.05]} /><meshStandardMaterial color="red" /></mesh>
        <mesh position={[0, 1.21, 0]}><boxGeometry args={[0.4, 0.1, 0.4]} /><meshStandardMaterial color="#ECEFF1" /></mesh>
    </group>
);

const PoliceStationModel = () => (
    <group>
        <mesh position={[0, 0.5, 0]} castShadow><boxGeometry args={[0.9, 1.0, 0.9]} /><meshStandardMaterial color="#448AFF" /></mesh>
        <mesh position={[0, 0.6, 0]}><boxGeometry args={[0.92, 0.2, 0.92]} /><meshStandardMaterial color="#FFFFFF" /></mesh>
        <mesh position={[0, 0.2, 0.46]}><boxGeometry args={[0.2, 0.4, 0.05]} /><meshStandardMaterial color="#212121" /></mesh>
        <mesh position={[0.2, 1.1, 0]}><sphereGeometry args={[0.1]} /><meshStandardMaterial color="red" /></mesh>
        <mesh position={[-0.2, 1.1, 0]}><sphereGeometry args={[0.1]} /><meshStandardMaterial color="blue" /></mesh>
    </group>
);

const FireStationModel = () => (
    <group>
        <mesh position={[0, 0.5, 0]} castShadow><boxGeometry args={[0.9, 1.0, 0.9]} /><meshStandardMaterial color="#D32F2F" /></mesh>
        <mesh position={[0, 0.3, 0.46]}><boxGeometry args={[0.6, 0.6, 0.05]} /><meshStandardMaterial color="#CFD8DC" /></mesh>
        <mesh position={[0, 0.3, 0.47]}><boxGeometry args={[0.6, 0.02, 0.05]} /><meshStandardMaterial color="#90A4AE" /></mesh>
        <mesh position={[0, 0.5, 0.47]}><boxGeometry args={[0.6, 0.02, 0.05]} /><meshStandardMaterial color="#90A4AE" /></mesh>
        <mesh position={[0, 0.1, 0.47]}><boxGeometry args={[0.6, 0.02, 0.05]} /><meshStandardMaterial color="#90A4AE" /></mesh>
    </group>
);

const SchoolModel = () => (
    <group>
        <mesh position={[0, 0.4, 0]} castShadow><boxGeometry args={[0.9, 0.8, 0.9]} /><meshStandardMaterial color="#8D6E63" /></mesh>
        <mesh position={[0, 0.85, 0]} rotation={[0, Math.PI/4, 0]}><coneGeometry args={[0.8, 0.5, 4]} /><meshStandardMaterial color="#3E2723" /></mesh>
        <mesh position={[0, 1.0, 0]}><boxGeometry args={[0.2, 0.4, 0.2]} /><meshStandardMaterial color="#FFF" /></mesh>
        <mesh position={[0, 1.1, 0.11]}><circleGeometry args={[0.08]} /><meshStandardMaterial color="#212121" /></mesh>
        <mesh position={[0, 1.25, 0]} rotation={[0, Math.PI/4, 0]}><coneGeometry args={[0.2, 0.2, 4]} /><meshStandardMaterial color="#3E2723" /></mesh>
    </group>
);

const LibraryModel = () => (
    <group>
        <mesh position={[0, 0.5, 0]} castShadow><boxGeometry args={[0.9, 1.0, 0.9]} /><meshStandardMaterial color="#F5F5F5" /></mesh>
        <mesh position={[-0.35, 0.5, 0.46]}><boxGeometry args={[0.1, 1.0, 0.05]} /><meshStandardMaterial color="#CFD8DC" /></mesh>
        <mesh position={[0.35, 0.5, 0.46]}><boxGeometry args={[0.1, 1.0, 0.05]} /><meshStandardMaterial color="#CFD8DC" /></mesh>
        <mesh position={[0, 0.5, 0.46]}><boxGeometry args={[0.1, 1.0, 0.05]} /><meshStandardMaterial color="#CFD8DC" /></mesh>
        <mesh position={[0, 1.05, 0]}><boxGeometry args={[1.0, 0.1, 1.0]} /><meshStandardMaterial color="#78909C" /></mesh>
    </group>
);

const StadiumModel = () => (
    <group>
        <mesh position={[0, 0.3, 0]}><cylinderGeometry args={[0.45, 0.4, 0.6, 8]} /><meshStandardMaterial color="#BDBDBD" /></mesh>
        <mesh position={[0, 0.61, 0]}><cylinderGeometry args={[0.35, 0.35, 0.05, 8]} /><meshStandardMaterial color="#4CAF50" /></mesh>
        <mesh position={[0, 0.65, 0]}><torusGeometry args={[0.4, 0.05, 4, 8]} rotation={[Math.PI/2, 0, 0]} /><meshStandardMaterial color="#757575" /></mesh>
    </group>
);

// --- Existing Models ---

const HouseModel = () => (
    <group>
        <mesh position={[0, 0.1, 0]} castShadow><boxGeometry args={[0.85, 0.2, 0.85]} /><meshStandardMaterial color="#5D4037" /></mesh>
        <mesh position={[0, 0.5, 0]} castShadow><boxGeometry args={[0.8, 0.6, 0.8]} /><meshStandardMaterial color="#F5DEB3" /></mesh>
        <mesh position={[-0.39, 0.5, 0.39]} castShadow><boxGeometry args={[0.05, 0.6, 0.05]} /><meshStandardMaterial color="#5D4037" /></mesh>
        <mesh position={[0.39, 0.5, 0.39]} castShadow><boxGeometry args={[0.05, 0.6, 0.05]} /><meshStandardMaterial color="#5D4037" /></mesh>
        <mesh position={[-0.39, 0.5, -0.39]} castShadow><boxGeometry args={[0.05, 0.6, 0.05]} /><meshStandardMaterial color="#5D4037" /></mesh>
        <mesh position={[0.39, 0.5, -0.39]} castShadow><boxGeometry args={[0.05, 0.6, 0.05]} /><meshStandardMaterial color="#5D4037" /></mesh>
        <mesh position={[0, 1.0, 0]} rotation={[0, Math.PI / 4, 0]} castShadow><coneGeometry args={[0.8, 0.6, 4]} /><meshStandardMaterial color="#D32F2F" /></mesh>
        <mesh position={[0, 0.35, 0.41]}><boxGeometry args={[0.2, 0.4, 0.05]} /><meshStandardMaterial color="#4E342E" /></mesh>
         <mesh position={[0.25, 0.5, 0.41]}><boxGeometry args={[0.2, 0.2, 0.05]} /><meshStandardMaterial color="#81D4FA" emissive="#81D4FA" emissiveIntensity={0.2} /></mesh>
    </group>
);

const BigHouseModel = () => (
    <group>
         <mesh position={[0, 0.3, 0]} castShadow><boxGeometry args={[0.9, 0.6, 0.9]} /><meshStandardMaterial color="#8D6E63" /></mesh>
         <mesh position={[0, 0.9, 0]} castShadow><boxGeometry args={[1.0, 0.6, 1.0]} /><meshStandardMaterial color="#EFEBE9" /></mesh>
         <mesh position={[0, 0.9, 0.51]}><boxGeometry args={[0.9, 0.05, 0.05]} /><meshStandardMaterial color="#5D4037" /></mesh>
         <mesh position={[0, 0.9, -0.51]}><boxGeometry args={[0.9, 0.05, 0.05]} /><meshStandardMaterial color="#5D4037" /></mesh>
         <mesh position={[0.51, 0.9, 0]} rotation={[0,Math.PI/2,0]}><boxGeometry args={[0.9, 0.05, 0.05]} /><meshStandardMaterial color="#5D4037" /></mesh>
         <mesh position={[-0.51, 0.9, 0]} rotation={[0,Math.PI/2,0]}><boxGeometry args={[0.9, 0.05, 0.05]} /><meshStandardMaterial color="#5D4037" /></mesh>
        <mesh position={[0, 1.4, 0]} rotation={[0, 0, 0]} castShadow><boxGeometry args={[1.1, 0.2, 1.1]} /><meshStandardMaterial color="#3E2723" /></mesh>
        <mesh position={[0, 1.55, 0]} rotation={[0, 0, 0]} castShadow><boxGeometry args={[0.7, 0.3, 0.7]} /><meshStandardMaterial color="#3E2723" /></mesh>
         <mesh position={[0.3, 1.6, 0.3]} castShadow><boxGeometry args={[0.2, 0.8, 0.2]} /><meshStandardMaterial color="#795548" /></mesh>
    </group>
);

const CastleModel = () => (
    <group>
        <mesh position={[0, 0.75, 0]} castShadow><boxGeometry args={[0.85, 1.5, 0.85]} /><meshStandardMaterial color="#9E9E9E" roughness={0.9} /></mesh>
        <mesh position={[0, 0.4, 0.43]}><boxGeometry args={[0.3, 0.5, 0.05]} /><meshStandardMaterial color="#3E2723" /></mesh>
        {[[-0.35,-0.35], [0.35,-0.35], [-0.35,0.35], [0.35,0.35]].map(([x, z], i) => (
            <mesh key={i} position={[x, 1.6, z]} castShadow><boxGeometry args={[0.25, 0.3, 0.25]} /><meshStandardMaterial color="#757575" /></mesh>
        ))}
        <mesh position={[0, 2.0, 0]}><cylinderGeometry args={[0.02, 0.02, 1]} /><meshStandardMaterial color="#FFF" /></mesh>
        <mesh position={[0.15, 2.3, 0]}><boxGeometry args={[0.3, 0.2, 0.01]} /><meshStandardMaterial color="blue" /></mesh>
    </group>
);

const WindmillModel = () => {
    const ref = useRef<THREE.Group>(null);
    useFrame(({ clock }) => {
        if (ref.current) {
            ref.current.rotation.z = clock.getElapsedTime();
        }
    });
    return (
        <group>
            <mesh position={[0, 0.6, 0]} castShadow><cylinderGeometry args={[0.4, 0.5, 1.2, 8]} /><meshStandardMaterial color="#A1887F" /></mesh>
            <mesh position={[0, 1.2, 0]} castShadow><coneGeometry args={[0.4, 0.5, 8]} /><meshStandardMaterial color="#5D4037" /></mesh>
            <group position={[0, 1.0, 0.4]} ref={ref}>
                <mesh position={[0, 0, 0]}><sphereGeometry args={[0.1]} /><meshStandardMaterial color="#3E2723" /></mesh>
                {[0, 90, 180, 270].map((rot) => (
                    <group key={rot} rotation={[0, 0, rot * Math.PI / 180]}>
                        <mesh position={[0, 0.6, 0]}><boxGeometry args={[0.1, 1.2, 0.05]} /><meshStandardMaterial color="#ECEFF1" /></mesh>
                    </group>
                ))}
            </group>
        </group>
    );
};

const BellModel = () => (
    <group>
        <mesh position={[-0.3, 0.5, 0]}><boxGeometry args={[0.1, 1.0, 0.1]} /><meshStandardMaterial color="#5D4037" /></mesh>
        <mesh position={[0.3, 0.5, 0]}><boxGeometry args={[0.1, 1.0, 0.1]} /><meshStandardMaterial color="#5D4037" /></mesh>
        <mesh position={[0, 0.9, 0]}><boxGeometry args={[0.7, 0.1, 0.1]} /><meshStandardMaterial color="#5D4037" /></mesh>
        <mesh position={[0, 0.6, 0]} castShadow>
            <coneGeometry args={[0.2, 0.3, 8, 1, true]} />
            <meshStandardMaterial color="#FFD700" metallic roughness={0.3} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, 0.6, 0]}>
             <sphereGeometry args={[0.1]} />
             <meshStandardMaterial color="#FFD700" />
        </mesh>
    </group>
);

const FountainModel = () => (
    <group>
        <mesh position={[0, 0.1, 0]}><cylinderGeometry args={[0.5, 0.4, 0.2, 8]} /><meshStandardMaterial color="#9E9E9E" /></mesh>
        <mesh position={[0, 0.15, 0]}><cylinderGeometry args={[0.35, 0.35, 0.21, 8]} /><meshStandardMaterial color="#29B6F6" opacity={0.8} transparent /></mesh>
        <mesh position={[0, 0.4, 0]}><cylinderGeometry args={[0.1, 0.15, 0.6, 8]} /><meshStandardMaterial color="#9E9E9E" /></mesh>
        <mesh position={[0, 0.7, 0]}><sphereGeometry args={[0.15]} /><meshStandardMaterial color="#29B6F6" /></mesh>
    </group>
);

const StatueModel = () => (
    <group>
        <mesh position={[0, 0.2, 0]}><boxGeometry args={[0.6, 0.4, 0.6]} /><meshStandardMaterial color="#757575" /></mesh>
        <mesh position={[0, 0.9, 0]}><boxGeometry args={[0.3, 0.8, 0.3]} /><meshStandardMaterial color="#BDBDBD" /></mesh>
        <mesh position={[0, 1.4, 0]}><sphereGeometry args={[0.2]} /><meshStandardMaterial color="#BDBDBD" /></mesh>
        <mesh position={[0, 1.1, 0.2]}><boxGeometry args={[0.4, 0.1, 0.2]} /><meshStandardMaterial color="#BDBDBD" /></mesh>
    </group>
);

const FarmModel = () => (
    <group>
        <mesh position={[0, 0.1, 0]}><boxGeometry args={[0.9, 0.2, 0.9]} /><meshStandardMaterial color="#5D4037" /></mesh>
        <mesh position={[0, 0.11, 0]}><boxGeometry args={[0.2, 0.21, 0.9]} /><meshStandardMaterial color="#29B6F6" /></mesh>
        {[[-0.3, -0.2], [-0.3, 0.2], [0.3, -0.2], [0.3, 0.2]].map(([x, z], i) => (
            <group key={i} position={[x, 0.2, z]}>
                <mesh position={[0, 0.15, 0]}><cylinderGeometry args={[0.05, 0.05, 0.3, 5]} /><meshStandardMaterial color="#C6FF00" /></mesh>
                <mesh position={[0, 0.3, 0]}><sphereGeometry args={[0.1]} /><meshStandardMaterial color="#FFEB3B" /></mesh>
            </group>
        ))}
    </group>
);

const MineModel = () => (
    <group>
        <mesh position={[0, 0.4, 0]} castShadow><boxGeometry args={[0.9, 0.8, 0.9]} /><meshStandardMaterial color="#616161" /></mesh>
        <mesh position={[0, 0.3, 0.4]} castShadow><boxGeometry args={[0.5, 0.5, 0.2]} /><meshStandardMaterial color="#212121" /></mesh>
        <mesh position={[0, 0.05, 0.6]} rotation={[0,0,0]}><boxGeometry args={[0.3, 0.02, 0.4]} /><meshStandardMaterial color="#5D4037" /></mesh>
        <mesh position={[0.3, 0.3, 0.5]} castShadow><boxGeometry args={[0.1, 0.6, 0.1]} /><meshStandardMaterial color="#4E342E" /></mesh>
        <mesh position={[-0.3, 0.3, 0.5]} castShadow><boxGeometry args={[0.1, 0.6, 0.1]} /><meshStandardMaterial color="#4E342E" /></mesh>
         <mesh position={[0, 0.6, 0.5]} castShadow><boxGeometry args={[0.7, 0.1, 0.1]} /><meshStandardMaterial color="#4E342E" /></mesh>
    </group>
);

const SawmillModel = () => (
    <group>
        <mesh position={[0, 0.2, 0]}><boxGeometry args={[0.9, 0.4, 0.9]} /><meshStandardMaterial color="#8D6E63" /></mesh>
        <mesh position={[-0.4, 0.7, -0.4]}><boxGeometry args={[0.1, 0.8, 0.1]} /><meshStandardMaterial color="#5D4037" /></mesh>
        <mesh position={[0.4, 0.7, -0.4]}><boxGeometry args={[0.1, 0.8, 0.1]} /><meshStandardMaterial color="#5D4037" /></mesh>
        <mesh position={[0, 1.1, -0.4]}><boxGeometry args={[1, 0.1, 0.4]} /><meshStandardMaterial color="#A1887F" /></mesh>
        <mesh position={[0, 0.45, 0]} rotation={[0, 0, Math.PI/2]}><cylinderGeometry args={[0.15, 0.15, 0.8, 8]} /><meshStandardMaterial color="#A1887F" /></mesh>
        <mesh position={[0, 0.6, 0]} rotation={[0, 0, 0]}><cylinderGeometry args={[0.25, 0.25, 0.05, 16]} /><meshStandardMaterial color="#B0BEC5" metallic roughness={0.3} /></mesh>
    </group>
);

const SmithModel = () => (
    <group>
        <mesh position={[0, 0.1, 0]}><boxGeometry args={[0.9, 0.2, 0.9]} /><meshStandardMaterial color="#757575" /></mesh>
        <mesh position={[0.25, 0.4, 0.25]}><boxGeometry args={[0.4, 0.4, 0.4]} /><meshStandardMaterial color="#424242" /></mesh>
        <mesh position={[0.25, 0.61, 0.25]}><boxGeometry args={[0.3, 0.05, 0.3]} /><meshStandardMaterial color="#FF5722" emissive="#FF5722" emissiveIntensity={1.5} /></mesh>
        <mesh position={[0.25, 0.8, 0.25]}><boxGeometry args={[0.2, 0.5, 0.2]} /><meshStandardMaterial color="#424242" /></mesh>
        <mesh position={[-0.2, 0.35, -0.2]}><boxGeometry args={[0.2, 0.3, 0.4]} /><meshStandardMaterial color="#263238" /></mesh>
    </group>
);

const StoreModel = () => (
    <group>
         <mesh position={[0, 0.4, 0]} castShadow><boxGeometry args={[0.8, 0.8, 0.8]} /><meshStandardMaterial color="#D1C4E9" /></mesh>
        <mesh position={[0, 0.8, 0]}><boxGeometry args={[0.85, 0.1, 0.85]} /><meshStandardMaterial color="#673AB7" /></mesh>
        <mesh position={[0, 0.3, 0.41]}><boxGeometry args={[0.6, 0.4, 0.05]} /><meshStandardMaterial color="#81D4FA" transparent opacity={0.6} /></mesh>
        <mesh position={[0, 0.6, 0.5]} rotation={[Math.PI / 4, 0, 0]}><boxGeometry args={[0.85, 0.05, 0.4]} /><meshStandardMaterial color="#F44336" /></mesh>
    </group>
);

const InnModel = () => (
    <group>
        <mesh position={[0, 0.6, 0]}><boxGeometry args={[0.8, 1.2, 0.8]} /><meshStandardMaterial color="#FFCC80" /></mesh>
        <mesh position={[0, 1.25, 0]} rotation={[0,Math.PI/4,0]}><coneGeometry args={[0.8, 0.5, 4]} /><meshStandardMaterial color="#5D4037" /></mesh>
        <mesh position={[0.45, 0.8, 0]} rotation={[0, 0, 0]}><boxGeometry args={[0.1, 0.3, 0.4]} /><meshStandardMaterial color="#5D4037" /></mesh>
        <mesh position={[0.51, 0.8, 0]} rotation={[0, 0, 0]}><boxGeometry args={[0.01, 0.2, 0.3]} /><meshStandardMaterial color="#FFF" /></mesh>
    </group>
)

const RoadModel = ({ connections }: { connections?: { n: boolean, s: boolean, e: boolean, w: boolean } }) => (
    <group>
        <mesh position={[0, 0.05, 0]} receiveShadow><boxGeometry args={[1, 0.1, 1]} /><meshStandardMaterial color="#78909C" /></mesh>
        <mesh position={[0, 0.06, 0]}><boxGeometry args={[0.2, 0.11, 0.2]} /><meshStandardMaterial color="#90A4AE" /></mesh>
        
        {connections?.n && <mesh position={[0, 0.06, -0.3]}><boxGeometry args={[0.15, 0.11, 0.6]} /><meshStandardMaterial color="#ECEFF1" /></mesh>}
        {connections?.s && <mesh position={[0, 0.06, 0.3]}><boxGeometry args={[0.15, 0.11, 0.6]} /><meshStandardMaterial color="#ECEFF1" /></mesh>}
        {connections?.e && <mesh position={[0.3, 0.06, 0]}><boxGeometry args={[0.6, 0.11, 0.15]} /><meshStandardMaterial color="#ECEFF1" /></mesh>}
        {connections?.w && <mesh position={[-0.3, 0.06, 0]}><boxGeometry args={[0.6, 0.11, 0.15]} /><meshStandardMaterial color="#ECEFF1" /></mesh>}
    </group>
);

const WallModel = () => (
    <group>
        <mesh position={[0, 0.4, 0]} castShadow><boxGeometry args={[1, 0.8, 0.3]} /><meshStandardMaterial color="#9E9E9E" /></mesh>
        <mesh position={[0, 0.4, 0]} rotation={[0, Math.PI/2, 0]} castShadow><boxGeometry args={[1, 0.8, 0.3]} /><meshStandardMaterial color="#9E9E9E" /></mesh>
        <mesh position={[0, 0.5, 0]}><boxGeometry args={[0.35, 1, 0.35]} /><meshStandardMaterial color="#757575" /></mesh>
    </group>
);

const TowerModel = () => (
    <group>
        <mesh position={[0, 1.0, 0]} castShadow><cylinderGeometry args={[0.3, 0.4, 2.0, 8]} /><meshStandardMaterial color="#757575" flatShading /></mesh>
         <mesh position={[0, 2.25, 0]} castShadow><coneGeometry args={[0.4, 0.8, 8]} /><meshStandardMaterial color="#37474F" flatShading /></mesh>
        <mesh position={[0, 1.5, 0.28]}><boxGeometry args={[0.1, 0.2, 0.05]} /><meshStandardMaterial color="#212121" /></mesh>
    </group>
);

// --- Effects Manager ---
export const EffectsManager = () => {
    const effects = useGameStore(state => state.effects);
    return (
        <group>
            {effects.map(effect => <Effect key={effect.id} effect={effect} />)}
        </group>
    )
}

const Effect: React.FC<{ effect: any }> = ({ effect }) => {
    const ref = useRef<THREE.Group>(null);
    useFrame(({ clock }) => {
        if (ref.current) {
            const age = (Date.now() - effect.startTime) / 1000;
            if (effect.type === 'FIRE') {
                const scale = Math.max(0, 1 - age);
                ref.current.scale.set(scale, scale, scale);
                ref.current.rotation.y += 0.1;
            } else if (effect.type === 'LIGHTNING') {
                ref.current.visible = age < 0.2 || (age > 0.3 && age < 0.4);
            }
        }
    });

    if (effect.type === 'FIRE') {
        return (
            <group ref={ref} position={[effect.x, 2, effect.z]}>
                 <mesh>
                     <dodecahedronGeometry args={[0.8, 0]} />
                     <meshBasicMaterial color="#FF5722" wireframe />
                 </mesh>
                 <mesh position={[0, 0.5, 0]}>
                     <octahedronGeometry args={[0.5, 0]} />
                     <meshBasicMaterial color="#FFC107" />
                 </mesh>
            </group>
        );
    }

    if (effect.type === 'LIGHTNING') {
        return (
             <group ref={ref} position={[effect.x, 4, effect.z]}>
                <mesh position={[0, 0, 0]}>
                    <cylinderGeometry args={[0.1, 0.01, 8]} />
                    <meshBasicMaterial color="#FFFF00" />
                </mesh>
            </group>
        )
    }

    return null;
}

// --- Main Voxel Grid Component ---

export const VoxelGrid: React.FC = () => {
  const voxels = useGameStore((state) => state.voxels);
  const voxelList = useMemo(() => Object.values(voxels), [voxels]);
  
  const { addBuilding, removeBuilding, selectedCategory } = useGameStore();
  const [hovered, setHovered] = useState<string | null>(null);

  const handleClick = (e: any, v: VoxelData) => {
    e.stopPropagation();
    if (selectedCategory === Category.DEMOLISH) {
        if (v.type !== 'Ground' && v.type !== 'Water' && v.type !== 'Sand' && v.type !== 'Snow' && v.type !== 'Stone') {
            removeBuilding(v.x, v.z);
        }
    } else {
        addBuilding(v.x, v.z);
    }
  };

  const getVoxelType = (x: number, z: number) => voxels[`${x},${z}`]?.type;

  return (
    <group>
        <EffectsManager />
        {voxelList.map((v) => {
             const key = `${v.x},${v.z}`;
             const isWater = v.type === 'Water';
             
             let Content = null;
             let renderGround = true; 
             let groundColor = v.color;

             if (v.type === 'Tree') {
                 groundColor = v.y >= 4 ? '#ffffff' : '#4ade80'; 
                 Content = <TreeModel variant={v.y >= 4 ? 'snow' : 'normal'} />;
             } else if (v.type === BuildingType.HOUSE) Content = <HouseModel />;
             else if (v.type === BuildingType.BIG_HOUSE) Content = <BigHouseModel />;
             else if (v.type === BuildingType.CASTLE) Content = <CastleModel />;
             else if (v.type === BuildingType.FARM) Content = <FarmModel />;
             else if (v.type === BuildingType.MINE) Content = <MineModel />;
             else if (v.type === BuildingType.SAWMILL) Content = <SawmillModel />;
             else if (v.type === BuildingType.SMITH) Content = <SmithModel />;
             else if (v.type === BuildingType.WINDMILL) Content = <WindmillModel />;
             else if (v.type === BuildingType.FACTORY) Content = <FactoryModel />;
             
             else if (v.type === BuildingType.HOSPITAL) Content = <HospitalModel />;
             else if (v.type === BuildingType.POLICE) Content = <PoliceStationModel />;
             else if (v.type === BuildingType.FIRE_STATION) Content = <FireStationModel />;
             else if (v.type === BuildingType.SCHOOL) Content = <SchoolModel />;
             else if (v.type === BuildingType.LIBRARY) Content = <LibraryModel />;
             else if (v.type === BuildingType.STADIUM) Content = <StadiumModel />;

             else if (v.type === BuildingType.STORE) Content = <StoreModel />;
             else if (v.type === BuildingType.INN) Content = <InnModel />;
             else if (v.type === BuildingType.BAR) Content = <InnModel />;
             else if (v.type === BuildingType.FOUNTAIN) Content = <FountainModel />;
             else if (v.type === BuildingType.STATUE) Content = <StatueModel />;
             else if (v.type === BuildingType.BELL) Content = <BellModel />;
             
             else if (v.type === BuildingType.ROAD) {
                 const n = getVoxelType(v.x, v.z - 1) === BuildingType.ROAD;
                 const s = getVoxelType(v.x, v.z + 1) === BuildingType.ROAD;
                 const e = getVoxelType(v.x + 1, v.z) === BuildingType.ROAD;
                 const w = getVoxelType(v.x - 1, v.z) === BuildingType.ROAD;
                 Content = <RoadModel connections={{n, s, e, w}} />;
             }
             else if (v.type === BuildingType.WALL) Content = <WallModel />;
             else if (v.type === BuildingType.TOWER) Content = <TowerModel />;
             
             if (Object.values(BuildingType).includes(v.type as any)) {
                 if (v.y <= 0) groundColor = '#3b82f6'; 
                 else if (v.y >= 4) groundColor = '#ffffff'; 
                 else groundColor = '#4ade80'; 
             } else if (!isWater) {
                 groundColor = v.color;
             }

             const isHovered = hovered === key;
             
             return (
                <group key={key} position={[v.x, v.y, v.z]}>
                    {renderGround && (
                        <group 
                            onClick={(e) => handleClick(e, v)}
                            onPointerMove={(e) => { e.stopPropagation(); setHovered(key); }}
                            onPointerOut={(e) => { e.stopPropagation(); setHovered(null); }}
                        >
                            <BaseBlock 
                                color={isHovered ? '#FFD54F' : groundColor} 
                                height={isWater ? 0.8 : 1} 
                                opacity={isWater ? 0.7 : 1}
                                transparent={isWater}
                            />
                            {!isWater && (
                                <mesh position={[0, 0, 0]}>
                                    <boxGeometry args={[1.01, 1, 1.01]} />
                                    <meshBasicMaterial color="black" wireframe transparent opacity={0.03} />
                                </mesh>
                            )}
                        </group>
                    )}
                    {Content && (
                        <group position={[0, 0.5, 0]}>
                            {Content}
                        </group>
                    )}
                </group>
             );
        })}
    </group>
  );
};
