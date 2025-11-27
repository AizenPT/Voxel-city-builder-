
import React from 'react';
import { useGameStore } from '../../store/gameStore';
import { Category, BuildingType } from '../../types';
import { Home, Briefcase, ShoppingCart, Wrench, Trash2, Map, Palette, Flame, Trees, Building2, GraduationCap, Trophy, HeartPulse, Shield, Siren } from 'lucide-react';

const CATEGORIES = [
  { id: Category.NATURE, icon: Flame, label: 'Powers' },
  { id: Category.HOUSING, icon: Home, label: 'Housing' },
  { id: Category.SERVICES, icon: Building2, label: 'Services' },
  { id: Category.INDUSTRIAL, icon: Wrench, label: 'Jobs' },
  { id: Category.COMMERCIAL, icon: ShoppingCart, label: 'Shops' },
  { id: Category.DECORATION, icon: Palette, label: 'Decor' },
  { id: Category.MISC, icon: Map, label: 'Misc' },
  { id: Category.DEMOLISH, icon: Trash2, label: 'Clear' },
];

const BUILDINGS: Record<Category, BuildingType[]> = {
  [Category.NATURE]: [
      BuildingType.RAISE_GROUND, BuildingType.LOWER_GROUND, 
      BuildingType.PAINT_WATER, BuildingType.PAINT_SAND, BuildingType.PAINT_GRASS,
      BuildingType.PLANT_TREE, BuildingType.REMOVE_TREE, 
      BuildingType.FIRE, BuildingType.LIGHTNING
  ],
  [Category.HOUSING]: [BuildingType.HOUSE, BuildingType.BIG_HOUSE, BuildingType.CASTLE],
  [Category.SERVICES]: [
      BuildingType.HOSPITAL, BuildingType.POLICE, BuildingType.FIRE_STATION,
      BuildingType.SCHOOL, BuildingType.LIBRARY, BuildingType.STADIUM
  ],
  [Category.INDUSTRIAL]: [BuildingType.FARM, BuildingType.MINE, BuildingType.SAWMILL, BuildingType.SMITH, BuildingType.WINDMILL, BuildingType.FACTORY],
  [Category.COMMERCIAL]: [BuildingType.STORE, BuildingType.INN, BuildingType.BAR],
  [Category.DECORATION]: [BuildingType.FOUNTAIN, BuildingType.STATUE, BuildingType.BELL],
  [Category.MISC]: [BuildingType.ROAD, BuildingType.WALL, BuildingType.TOWER],
  [Category.DEMOLISH]: [], 
};

const BuildingIcon = ({ type }: { type: BuildingType }) => {
    // Specialized Icons for Services/Special
    if (type === BuildingType.HOSPITAL) return <HeartPulse className="w-4 h-4 text-red-500" />;
    if (type === BuildingType.POLICE) return <Shield className="w-4 h-4 text-blue-500" />;
    if (type === BuildingType.FIRE_STATION) return <Siren className="w-4 h-4 text-orange-500" />;
    if (type === BuildingType.SCHOOL) return <GraduationCap className="w-4 h-4 text-yellow-600" />;
    if (type === BuildingType.STADIUM) return <Trophy className="w-4 h-4 text-yellow-400" />;
    
    // Default Icons for Powers
    switch(type) {
        case BuildingType.RAISE_GROUND: return <div className="w-4 h-4 bg-green-600 rounded-sm border border-white" />;
        case BuildingType.LOWER_GROUND: return <div className="w-4 h-4 bg-blue-600 rounded-sm border border-white" />;
        case BuildingType.PAINT_WATER: return <div className="w-4 h-4 bg-blue-400 rounded-full" />;
        case BuildingType.PAINT_SAND: return <div className="w-4 h-4 bg-yellow-300 rounded-full" />;
        case BuildingType.PAINT_GRASS: return <div className="w-4 h-4 bg-green-500 rounded-full" />;
        case BuildingType.PLANT_TREE: return <Trees className="w-4 h-4 text-green-600" />;
        case BuildingType.REMOVE_TREE: return <Trash2 className="w-4 h-4 text-red-600" />;
        case BuildingType.FIRE: return <Flame className="w-4 h-4 text-orange-500" />;
        case BuildingType.LIGHTNING: return <div className="w-4 h-4 text-yellow-400 font-bold">⚡</div>;
        default: return null;
    }
}

export const Toolbar: React.FC = () => {
  const { selectedCategory, selectedBuilding, setCategory, setBuilding } = useGameStore();

  return (
    <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-[95%] max-w-4xl bg-slate-900/90 backdrop-blur-md rounded-2xl p-3 border border-slate-700 shadow-xl text-white pointer-events-auto">
      
      {/* Category Tabs - Horizontal Scroll */}
      <div className="flex space-x-1 mb-3 overflow-x-auto scrollbar-hide pb-1">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setCategory(cat.id)}
            className={`flex items-center px-3 py-2 rounded-lg transition-all flex-shrink-0 whitespace-nowrap ${
              selectedCategory === cat.id
                ? 'bg-blue-600 text-white shadow-md font-semibold'
                : 'bg-slate-800/50 text-slate-400 hover:bg-slate-700 hover:text-slate-200'
            }`}
          >
            <cat.icon className="w-4 h-4 mr-1.5" />
            <span className="text-xs uppercase tracking-wide">{cat.label}</span>
          </button>
        ))}
      </div>

      {/* Building Selection Grid - Horizontal Scroll */}
      <div className="bg-slate-800/40 rounded-xl p-2 min-h-[50px] flex items-center overflow-x-auto scrollbar-hide">
        {selectedCategory === Category.DEMOLISH ? (
             <div className="text-slate-300 italic flex items-center text-sm w-full justify-center">
                 <Trash2 className="w-4 h-4 mr-2 text-red-400" /> Click on any structure to remove it
             </div>
        ) : (
            <div className="flex gap-2 flex-nowrap px-1">
            {BUILDINGS[selectedCategory]?.map((b) => (
                <button
                key={b}
                onClick={() => setBuilding(b)}
                className={`px-4 py-2 rounded-lg text-xs font-medium border transition-all shadow-sm flex items-center gap-2 whitespace-nowrap flex-shrink-0 ${
                    selectedBuilding === b
                    ? 'border-blue-400 bg-blue-500/30 text-blue-100 scale-105'
                    : 'border-slate-600 bg-slate-700/50 text-slate-300 hover:border-slate-500 hover:bg-slate-600'
                }`}
                >
                <BuildingIcon type={b} />
                {b}
                </button>
            ))}
            </div>
        )}
      </div>
    </div>
  );
};
