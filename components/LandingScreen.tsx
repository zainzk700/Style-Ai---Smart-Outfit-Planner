import React from 'react';
import { Sparkles, UserCircle, ArrowRight } from 'lucide-react';
import FileUpload from './FileUpload';
import { UserProfile } from '../types';

interface LandingScreenProps {
    onUpload: (image: string) => void;
    onOpenProfile: () => void;
    userProfile: UserProfile | null;
    onQuickStart: () => void;
}

const LandingScreen: React.FC<LandingScreenProps> = ({ onUpload, onOpenProfile, userProfile, onQuickStart }) => {
    return (
        <div className="min-h-screen flex flex-col relative bg-gradient-to-br from-purple-50 to-white">
            
            {/* Top Bar */}
            <div className="absolute top-0 right-0 p-6 w-full flex justify-end z-10">
                <button 
                    onClick={onOpenProfile}
                    className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm hover:shadow-md transition text-gray-700 hover:text-purple-600"
                >
                    <span className="text-sm font-bold">{userProfile ? userProfile.name : 'Profile'}</span>
                    <UserCircle size={24} />
                </button>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center p-6">
                <div className="text-center max-w-md w-full">
                    <div className="inline-block p-3 bg-purple-100 rounded-full mb-4">
                        <Sparkles className="text-purple-600" />
                    </div>
                    <h1 className="text-5xl font-bold mb-4 serif text-gray-900">Style<span className="text-purple-600">AI</span></h1>
                    <p className="text-gray-600 mb-8 text-lg">
                        Upload your photo. Select the event. We'll tell you exactly what to wear.
                    </p>
                    
                    {/* Quick Start Option */}
                    {userProfile && (
                        <div className="mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
                             <button 
                                onClick={onQuickStart}
                                className="w-full bg-white border-2 border-purple-100 p-4 rounded-2xl flex items-center justify-between group hover:border-purple-300 hover:shadow-md transition"
                            >
                                <div className="text-left">
                                    <p className="text-xs font-bold text-purple-600 uppercase tracking-wide">Welcome back</p>
                                    <p className="font-bold text-gray-800 text-lg">Continue as {userProfile.name}</p>
                                    <p className="text-xs text-gray-400 capitalize">{userProfile.skinTone} Tone • {userProfile.stylePreference}</p>
                                </div>
                                <div className="bg-purple-100 p-2 rounded-full text-purple-600 group-hover:bg-purple-600 group-hover:text-white transition">
                                    <ArrowRight size={20} />
                                </div>
                            </button>
                            <div className="relative my-6">
                                <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-200"></div></div>
                                <div className="relative flex justify-center"><span className="bg-gradient-to-br from-purple-50 to-white px-2 text-sm text-gray-400 font-medium">OR</span></div>
                            </div>
                        </div>
                    )}

                    <FileUpload onUpload={onUpload} />
                </div>
            </div>
        </div>
    );
};

export default LandingScreen;