
import React, { useState } from 'react';
import { Menu, X, RefreshCw } from 'lucide-react';
import { useGameStore } from '../../store/gameStore';

export const GameMenu: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const generateWorld = useGameStore(state => state.generateWorld);

    const handleGenerate = (type: 'normal' | 'flat' | 'desert' | 'snow') => {
        if (window.confirm("This will erase your current world. Are you sure?")) {
            generateWorld(type);
            setIsOpen(false);
        }
    }

    return (
        <>
            {/* Menu Button */}
            <button 
                onClick={() => setIsOpen(true)}
                className="absolute top-4 left-4 z-50 bg-slate-800 text-white p-2 rounded-lg hover:bg-slate-700 shadow-lg border border-slate-600 transition-all"
            >
                <Menu className="w-6 h-6" />
            </button>

            {/* Menu Modal */}
            {isOpen && (
                <div className="absolute inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                    <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 w-full max-w-md shadow-2xl relative">
                        <button 
                            onClick={() => setIsOpen(false)}
                            className="absolute top-4 right-4 text-slate-400 hover:text-white"
                        >
                            <X className="w-6 h-6" />
                        </button>

                        <h2 className="text-2xl font-bold text-white mb-2">Game Menu</h2>
                        <p className="text-slate-400 mb-6 text-sm">Control your world generation settings.</p>

                        <div className="space-y-4">
                            <div>
                                <h3 className="text-slate-200 font-semibold mb-3 flex items-center">
                                    <RefreshCw className="w-4 h-4 mr-2" /> Generate New World
                                </h3>
                                <div className="grid grid-cols-2 gap-3">
                                    <button 
                                        onClick={() => handleGenerate('normal')}
                                        className="bg-green-700 hover:bg-green-600 text-white py-3 px-4 rounded-lg text-sm font-medium transition-colors border border-green-600"
                                    >
                                        Normal
                                    </button>
                                    <button 
                                        onClick={() => handleGenerate('flat')}
                                        className="bg-blue-700 hover:bg-blue-600 text-white py-3 px-4 rounded-lg text-sm font-medium transition-colors border border-blue-600"
                                    >
                                        Flat Lands
                                    </button>
                                    <button 
                                        onClick={() => handleGenerate('desert')}
                                        className="bg-yellow-700 hover:bg-yellow-600 text-white py-3 px-4 rounded-lg text-sm font-medium transition-colors border border-yellow-600"
                                    >
                                        Desert
                                    </button>
                                    <button 
                                        onClick={() => handleGenerate('snow')}
                                        className="bg-slate-500 hover:bg-slate-400 text-white py-3 px-4 rounded-lg text-sm font-medium transition-colors border border-slate-400"
                                    >
                                        Winter
                                    </button>
                                </div>
                            </div>

                            <div className="border-t border-slate-700 pt-4 mt-4">
                                <h3 className="text-slate-200 font-semibold mb-2 text-sm">Controls</h3>
                                <ul className="text-xs text-slate-400 space-y-1">
                                    <li>• Right Click + Drag to Pan</li>
                                    <li>• Left Click + Drag to Rotate</li>
                                    <li>• Scroll to Zoom</li>
                                    <li>• Select 'Nature' tab for Terraforming</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
