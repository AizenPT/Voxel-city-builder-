
export enum Category {
  HOUSING = 'Housing',
  INDUSTRIAL = 'Industrial',
  SERVICES = 'Services', // New Category
  COMMERCIAL = 'Commercial',
  DECORATION = 'Decoration',
  NATURE = 'Nature',
  MISC = 'Misc',
  DEMOLISH = 'Demolish',
}

export enum BuildingType {
  // Housing
  HOUSE = 'House',
  BIG_HOUSE = 'Big House',
  CASTLE = 'Castle',
  
  // Industrial
  FARM = 'Farm',
  MINE = 'Mine',
  SAWMILL = 'Sawmill',
  SMITH = 'Smith',
  WINDMILL = 'Windmill',
  FACTORY = 'Factory', // New
  
  // Services (New)
  HOSPITAL = 'Hospital',
  POLICE = 'Police',
  FIRE_STATION = 'Fire St.',
  SCHOOL = 'School',
  LIBRARY = 'Library',
  STADIUM = 'Stadium',

  // Commercial
  STORE = 'Store',
  INN = 'Inn',
  BAR = 'Bar',
  
  // Decoration / Misc
  FOUNTAIN = 'Fountain',
  STATUE = 'Statue',
  BELL = 'Bell',
  
  // Infrastructure
  ROAD = 'Road',
  WALL = 'Wall',
  TOWER = 'Tower',
  
  // Nature / Powers
  RAISE_GROUND = 'Raise Land',
  LOWER_GROUND = 'Lower Land',
  PLANT_TREE = 'Plant Forest',
  REMOVE_TREE = 'Deforest',
  FIRE = 'Meteor/Fire',
  LIGHTNING = 'Lightning',
  PAINT_WATER = 'Water',
  PAINT_SAND = 'Sand',
  PAINT_GRASS = 'Land/Grass', // Renamed to clarify it makes land

  // Special
  NONE = 'None',
}

export type TerrainType = 'Ground' | 'Water' | 'Tree' | 'Stone' | 'Sand' | 'Snow' | 'Magma';

export type VoxelData = {
  x: number;
  y: number;
  z: number;
  type: BuildingType | TerrainType;
  color: string;
};

export type NPC = {
  id: string;
  x: number;
  z: number;
  homeX: number;
  homeZ: number;
  targetX?: number;
  targetZ?: number;
  state: 'IDLE' | 'WALKING';
};

export type GameEffect = {
    id: string;
    type: 'FIRE' | 'LIGHTNING';
    x: number;
    z: number;
    startTime: number;
}

// Increased Grid Size for bigger map
export const GRID_SIZE = 50;
