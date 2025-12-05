import React, { useState, useEffect } from 'react';
import { User, Check, ArrowLeft, Palette } from 'lucide-react';
import { Undertone, StylePreference, UserProfile } from '../types';

interface ProfileScreenProps {
    currentProfile: UserProfile | null;
    onSave: (profile: UserProfile) => void;
    onBack: () => void;
}

const ProfileScreen: React.FC<ProfileScreenProps> = ({ currentProfile, onSave, onBack }) => {
    const [name, setName] = useState(currentProfile?.name || '');
    const [skinTone, setSkinTone] = useState<Undertone>(currentProfile?.skinTone || 'warm');
    const [stylePreference, setStylePreference] = useState<StylePreference>(currentProfile?.stylePreference || 'Modern');

    const handleSave = () => {
        if (!name.trim()) {
            alert("Please enter your name");
            return;
        }
        onSave({ name, skinTone, stylePreference });
    };

    const styles: StylePreference[] = ['Classic', 'Modern', 'Bold', 'Minimalist'];
    const tones: Undertone[] = ['warm', 'cool', 'neutral'];

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            {/* Header */}
            <div className="bg-white p-4 shadow-sm flex items-center gap-4 sticky top-0 z-10">
                <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full transition">
                    <ArrowLeft size={24} className="text-gray-600" />
                </button>
                <h1 className="text-xl font-bold serif text-gray-900">Your Style Profile</h1>
            </div>

            <div className="flex-1 max-w-lg w-full mx-auto p-6 space-y-8">
                
                {/* Avatar & Name */}
                <div className="flex flex-col items-center gap-4">
                    <div className="w-24 h-24 bg-purple-100 rounded-full flex items-center justify-center border-4 border-white shadow-md">
                        <User size={40} className="text-purple-600" />
                    </div>
                    <div className="w-full">
                        <label className="block text-sm font-bold text-gray-500 mb-1 ml-1 uppercase tracking-wide">Name</label>
                        <input 
                            type="text" 
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Enter your name"
                            className="w-full p-4 rounded-xl border border-gray-200 bg-white font-bold text-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
                        />
                    </div>
                </div>

                {/* Skin Tone Selection */}
                <div>
                    <div className="flex items-center gap-2 mb-3">
                        <Palette size={18} className="text-purple-600" />
                        <label className="text-sm font-bold text-gray-500 uppercase tracking-wide">Skin Tone</label>
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                        {tones.map((tone) => (
                            <button
                                key={tone}
                                onClick={() => setSkinTone(tone)}
                                className={`relative p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2 ${
                                    skinTone === tone 
                                    ? 'border-purple-600 bg-purple-50 text-purple-900' 
                                    : 'border-gray-100 bg-white text-gray-500 hover:border-purple-200'
                                }`}
                            >
                                <div className={`w-8 h-8 rounded-full shadow-sm ${
                                    tone === 'warm' ? 'bg-[#eec098]' : 
                                    tone === 'cool' ? 'bg-[#f5d0c7]' : 'bg-[#e0c5a6]'
                                }`}></div>
                                <span className="font-bold text-sm capitalize">{tone}</span>
                                {skinTone === tone && (
                                    <div className="absolute top-2 right-2 text-purple-600">
                                        <Check size={16} />
                                    </div>
                                )}
                            </button>
                        ))}
                    </div>
                    <p className="text-xs text-gray-400 mt-2 ml-1">Select manually if you already know your undertone.</p>
                </div>

                {/* Style Preference */}
                <div>
                    <label className="block text-sm font-bold text-gray-500 mb-3 ml-1 uppercase tracking-wide">Style Preference</label>
                    <div className="grid grid-cols-2 gap-3">
                        {styles.map((style) => (
                            <button
                                key={style}
                                onClick={() => setStylePreference(style)}
                                className={`p-4 rounded-xl text-left transition-all border ${
                                    stylePreference === style
                                    ? 'bg-gray-900 text-white border-gray-900 shadow-lg transform scale-[1.02]'
                                    : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                                }`}
                            >
                                <span className="font-bold">{style}</span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Save Button */}
                <button 
                    onClick={handleSave}
                    className="w-full py-4 bg-purple-600 text-white font-bold rounded-xl hover:bg-purple-700 transition shadow-lg mt-8"
                >
                    Save Profile
                </button>

            </div>
        </div>
    );
};

export default ProfileScreen;