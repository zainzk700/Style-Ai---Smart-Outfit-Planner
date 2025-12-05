import React from 'react';
import { Crown, Briefcase, Music, Coffee } from 'lucide-react';
import { Undertone } from '../types';
import { OUTFIT_RULES } from '../constants';

interface EventSelectionScreenProps {
    undertone: Undertone;
    setUndertone: (tone: Undertone) => void;
    onGenerate: (occasionKey: string) => void;
}

const EventSelectionScreen: React.FC<EventSelectionScreenProps> = ({ undertone, setUndertone, onGenerate }) => {
    
    const getIcon = (name: string) => {
        switch (name) {
            case 'Crown': return <Crown size={32} />;
            case 'Briefcase': return <Briefcase size={32} />;
            case 'Music': return <Music size={32} />;
            case 'Coffee': return <Coffee size={32} />;
            default: return <Coffee size={32} />;
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="max-w-xl mx-auto">
                <h2 className="text-3xl font-bold serif text-gray-900 mb-2 text-center">Where are you going?</h2>
                <p className="text-center text-gray-500 mb-8">Select the occasion</p>
                
                {/* Tone Confirmation */}
                <div className="bg-white p-5 rounded-xl shadow-sm mb-8 border border-gray-100">
                    <p className="text-sm font-bold text-gray-500 mb-3 uppercase tracking-wide">Confirm Your Skin Tone:</p>
                    <div className="flex gap-2">
                        {(['warm', 'cool', 'neutral'] as Undertone[]).map(t => (
                            <button 
                                key={t}
                                onClick={() => setUndertone(t)}
                                className={`flex-1 py-3 rounded-lg text-sm font-bold capitalize transition-all ${undertone === t ? 'bg-black text-white shadow-lg scale-105' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
                            >
                                {t}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Occasion Grid */}
                <div className="grid grid-cols-2 gap-4">
                    {Object.entries(OUTFIT_RULES).map(([key, data]) => (
                        <button 
                            key={key}
                            onClick={() => onGenerate(key)}
                            className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-lg border border-gray-100 transition-all flex flex-col items-center gap-4 text-center group hover:-translate-y-1"
                        >
                            <div className="bg-purple-50 p-4 rounded-full text-purple-600 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                                {getIcon(data.iconName)}
                            </div>
                            <span className="font-bold text-gray-800 text-lg leading-tight">{data.label}</span>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default EventSelectionScreen;