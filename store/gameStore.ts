
import { create } from 'zustand';
import { BuildingType, Category, VoxelData, NPC, GRID_SIZE, GameEffect } from '../types';
import { noiseGenerator } from '../utils/noise';

type WorldPreset = 'normal' | 'flat' | 'desert' | 'snow' | 'water';

interface GameState {
  selectedCategory: Category;
  selectedBuilding: BuildingType | null;
  voxels: Record<string, VoxelData>; // Key: "x,z", Value: VoxelData
  npcs: NPC[];
  effects: GameEffect[];
  
  setCategory: (category: Category) => void;
  setBuilding: (building: BuildingType) => void;
  
  // Actions
  addBuilding: (x: number, z: number) => void;
  removeBuilding: (x: number, z: number) => void;
  triggerEffect: (type: 'FIRE' | 'LIGHTNING', x: number, z: number) => void;
  removeEffect: (id: string) => void;
  
  // Internal
  generateWorld: (preset?: WorldPreset) => void;
  spawnNPC: (x: number, z: number) => void;
  updateNPCs: (deltaTime: number) => void;
}

// Helper to get key
const getKey = (x: number, z: number) => `${x},${z}`;

export const useGameStore = create<GameState>((set, get) => ({
  selectedCategory: Category.HOUSING,
  selectedBuilding: BuildingType.HOUSE,
  voxels: {},
  npcs: [],
  effects: [],

  setCategory: (category) => set({ selectedCategory: category, selectedBuilding: null }),
  setBuilding: (building) => set({ selectedBuilding: building }),

  generateWorld: (preset = 'normal') => {
    const voxels: Record<string, VoxelData> = {};
    
    for (let x = 0; x < GRID_SIZE; x++) {
      for (let z = 0; z < GRID_SIZE; z++) {
        let y = 0;
        let type: any = 'Ground';
        let color = '#4ade80';

        if (preset === 'flat') {
            y = 1;
            type = 'Ground';
            color = '#4ade80';
        } else if (preset === 'water') {
            y = 0;
            type = 'Water';
            color = '#3b82f6';
        } else {
            // Noise based generation
            const scale = 0.06;
            const n = noiseGenerator.noise(x * scale, 0, z * scale); 
            
            let h = n;
            if (h < 0) h = h * 1.2;
            
            y = Math.floor((h + 0.5) * 5);

            if (preset === 'desert') {
                 if (y <= 0) { y = 0; type = 'Water'; color = '#3b82f6'; }
                 else { type = 'Sand'; color = '#fde047'; }
            } else if (preset === 'snow') {
                 if (y <= 0) { y = 0; type = 'Water'; color = '#3b82f6'; }
                 else { type = 'Snow'; color = '#ffffff'; }
            } else {
                // Normal
                if (y <= 0) {
                    y = 0;
                    type = 'Water';
                    color = '#3b82f6';
                } else if (y === 1) {
                    if (Math.random() > 0.95) { type = 'Sand'; color = '#fde047'; }
                    else { type = 'Ground'; color = '#4ade80'; }
                } else if (y >= 5) {
                    type = 'Snow'; color = '#ffffff';
                } else if (y >= 4) {
                    if (Math.random() > 0.6) { type = 'Stone'; color = '#9ca3af'; }
                } else {
                    type = 'Ground'; color = '#4ade80';
                }

                // Trees
                if ((type === 'Ground' || type === 'Snow') && type !== 'Water') {
                    const treeNoise = noiseGenerator.noise(x * 0.15, 50, z * 0.15);
                    if (treeNoise > 0.3 && Math.random() > 0.3) {
                        type = 'Tree';
                    }
                }
            }
        }

        voxels[getKey(x, z)] = { x, y, z, type, color };
      }
    }
    // Clear NPCs and Effects when regenerating
    set({ voxels, npcs: [], effects: [] });
  },

  triggerEffect: (type, x, z) => {
      const id = Math.random().toString(36).substr(2, 9);
      set(state => ({
          effects: [...state.effects, { id, type, x, z, startTime: Date.now() }]
      }));
      setTimeout(() => {
          get().removeEffect(id);
      }, 1000);
  },

  removeEffect: (id) => {
      set(state => ({
          effects: state.effects.filter(e => e.id !== id)
      }));
  },

  addBuilding: (x, z) => {
    const { selectedBuilding, voxels, spawnNPC, npcs, triggerEffect } = get();
    if (!selectedBuilding) return;

    const key = getKey(x, z);
    const existing = voxels[key];
    
    if (!existing) return;

    let newVoxel = { ...existing };

    // --- Terraforming & Nature Logic ---
    switch (selectedBuilding) {
        case BuildingType.RAISE_GROUND:
            newVoxel.y = Math.min(existing.y + 1, 8);
            if (newVoxel.y > 0 && newVoxel.type === 'Water') newVoxel.type = 'Sand';
            if (newVoxel.y > 4) newVoxel.type = 'Stone';
            if (newVoxel.y > 6) newVoxel.type = 'Snow';
            break;

        case BuildingType.LOWER_GROUND:
            newVoxel.y = Math.max(existing.y - 1, 0);
            if (newVoxel.y <= 0) {
                newVoxel.type = 'Water';
                newVoxel.color = '#3b82f6';
            } else if (newVoxel.y < 5) {
                newVoxel.type = 'Ground';
            }
            break;

        case BuildingType.PAINT_WATER:
            newVoxel.y = 0;
            newVoxel.type = 'Water';
            newVoxel.color = '#3b82f6';
            break;

        case BuildingType.PAINT_SAND:
            if (newVoxel.type === 'Water') newVoxel.y = 1;
            newVoxel.type = 'Sand';
            newVoxel.color = '#fde047';
            break;
        
        case BuildingType.PAINT_GRASS:
            if (newVoxel.type === 'Water') newVoxel.y = 1; 
            newVoxel.type = 'Ground';
            newVoxel.color = '#4ade80';
            break;

        case BuildingType.PLANT_TREE:
            if (existing.type !== 'Water' && existing.type !== 'Stone') {
                newVoxel.type = 'Tree';
            }
            break;

        case BuildingType.REMOVE_TREE:
            if (existing.type === 'Tree') {
                newVoxel.type = 'Ground';
            }
            break;

        case BuildingType.FIRE:
            triggerEffect('FIRE', x, z);
            if (existing.type !== 'Water') {
                newVoxel.type = 'Sand'; // Ash
                newVoxel.color = '#57534e'; 
            }
             const burnedNPCs = npcs.filter(n => Math.round(n.x) !== x || Math.round(n.z) !== z);
             if (burnedNPCs.length !== npcs.length) set({ npcs: burnedNPCs });
            break;

        case BuildingType.LIGHTNING:
            triggerEffect('LIGHTNING', x, z);
            if (existing.type !== 'Ground' && existing.type !== 'Water') {
                 newVoxel.type = 'Ground';
                 newVoxel.color = '#4ade80';
            }
             const zappedNPCs = npcs.filter(n => Math.round(n.x) !== x || Math.round(n.z) !== z);
             if (zappedNPCs.length !== npcs.length) set({ npcs: zappedNPCs });
            break;

        case BuildingType.HOUSE:
            spawnNPC(x, z);
            newVoxel.type = selectedBuilding;
            break;

        case BuildingType.BIG_HOUSE:
            spawnNPC(x, z);
            spawnNPC(x, z);
            newVoxel.type = selectedBuilding;
            break;

        default:
            if (existing.type === 'Water') return; 
            newVoxel.type = selectedBuilding;
            break;
    }
    
    set(state => ({
      voxels: { ...state.voxels, [key]: newVoxel }
    }));
  },

  removeBuilding: (x, z) => {
    const { voxels } = get();
    const key = getKey(x, z);
    const existing = voxels[key];
    if (!existing) return;

    let type: any = 'Ground';
    let color = '#4ade80';
    
    if (existing.y <= 0) { type = 'Water'; color = '#3b82f6'; }
    else if (existing.y >= 5) { type = 'Snow'; color = '#ffffff'; }
    else if (existing.y >= 4) { type = 'Stone'; color = '#9ca3af'; }
    
    const newVoxel = { ...existing, type, color };
    set(state => ({
      voxels: { ...state.voxels, [key]: newVoxel }
    }));
  },

  spawnNPC: (x, z) => {
      const npc: NPC = {
          id: Math.random().toString(36).substr(2, 9),
          x,
          z,
          homeX: x,
          homeZ: z,
          state: 'IDLE'
      };
      set(state => ({ npcs: [...state.npcs, npc] }));
  },

  updateNPCs: (deltaTime) => {
    set(state => {
        const newNPCs = state.npcs.map(npc => {
            const speed = 2.0 * deltaTime;
            let { x, z, targetX, targetZ, state, homeX, homeZ } = npc;

            if (state === 'IDLE') {
                if (Math.random() < 0.02) { 
                    const r = 8;
                    targetX = homeX + (Math.random() * r * 2 - r);
                    targetZ = homeZ + (Math.random() * r * 2 - r);
                    targetX = Math.max(0, Math.min(GRID_SIZE - 1, targetX));
                    targetZ = Math.max(0, Math.min(GRID_SIZE - 1, targetZ));
                    return { ...npc, targetX, targetZ, state: 'WALKING' };
                }
            } else if (state === 'WALKING' && targetX !== undefined && targetZ !== undefined) {
                const dx = targetX - x;
                const dz = targetZ - z;
                const dist = Math.sqrt(dx * dx + dz * dz);

                if (dist < 0.1) {
                    return { ...npc, x: targetX, z: targetZ, state: 'IDLE' };
                } else {
                    x += (dx / dist) * speed;
                    z += (dz / dist) * speed;
                }
            }

            return { ...npc, x, z };
        });
        return { npcs: newNPCs };
    });
  }
}));
