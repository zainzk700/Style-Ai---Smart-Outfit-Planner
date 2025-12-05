import React, { useState, useEffect } from 'react';
import LandingScreen from './components/LandingScreen';
import AnalyzingScreen from './components/AnalyzingScreen';
import EventSelectionScreen from './components/EventSelectionScreen';
import ResultScreen from './components/ResultScreen';
import ProfileScreen from './components/ProfileScreen';
import { Step, Undertone, UserProfile } from './types';

const App: React.FC = () => {
    const [step, setStep] = useState<Step>('landing');
    const [image, setImage] = useState<string | null>(null);
    const [undertone, setUndertone] = useState<Undertone>('warm'); 
    const [selectedOccasion, setSelectedOccasion] = useState<string | null>(null);
    const [userProfile, setUserProfile] = useState<UserProfile | null>(null);

    // Load profile from local storage on mount
    useEffect(() => {
        const savedProfile = localStorage.getItem('styleAI_profile');
        if (savedProfile) {
            try {
                setUserProfile(JSON.parse(savedProfile));
            } catch (e) {
                console.error("Failed to parse profile", e);
            }
        }
    }, []);

    const handleUpload = (img: string) => {
        setImage(img);
        setStep('analyzing');
    };

    const handleAnalysisComplete = (detectedTone: Undertone) => {
        setUndertone(detectedTone);
        setStep('select-event');
    };

    const handleGenerate = (occasionKey: string) => {
        setSelectedOccasion(occasionKey);
        setStep('result');
        window.scrollTo(0, 0);
    };

    const reset = () => {
        setImage(null);
        setStep('landing');
        setSelectedOccasion(null);
    };

    const retry = () => {
        setStep('select-event');
    };

    // Profile Handlers
    const handleSaveProfile = (profile: UserProfile) => {
        setUserProfile(profile);
        localStorage.setItem('styleAI_profile', JSON.stringify(profile));
        // If coming from analysis, update the current session tone too
        setUndertone(profile.skinTone); 
        setStep('landing');
    };

    const handleQuickStart = () => {
        if (userProfile) {
            // Skip analysis, use profile data
            setUndertone(userProfile.skinTone);
            // We use a placeholder image or null since we skipped analysis
            // If ResultScreen needs an image, we might need a default avatar or handle nulls.
            // For now, let's keep image null or use a placeholder if required by UI.
            setImage("https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&q=80"); 
            setStep('select-event');
        }
    };

    // Render logic based on step
    if (step === 'profile') {
        return (
            <ProfileScreen 
                currentProfile={userProfile} 
                onSave={handleSaveProfile} 
                onBack={() => setStep('landing')} 
            />
        );
    }

    if (step === 'landing') {
        return (
            <LandingScreen 
                onUpload={handleUpload} 
                onOpenProfile={() => setStep('profile')}
                userProfile={userProfile}
                onQuickStart={handleQuickStart}
            />
        );
    }

    if (step === 'analyzing' && image) {
        return <AnalyzingScreen image={image} onComplete={handleAnalysisComplete} />;
    }

    if (step === 'select-event') {
        return (
            <EventSelectionScreen 
                undertone={undertone} 
                setUndertone={setUndertone} 
                onGenerate={handleGenerate} 
            />
        );
    }

    if (step === 'result' && image && selectedOccasion) {
        return (
            <ResultScreen 
                image={image}
                undertone={undertone}
                occasionKey={selectedOccasion}
                onReset={reset}
                onRetry={retry}
            />
        );
    }

    // Fallback/Error state
    return <LandingScreen onUpload={handleUpload} onOpenProfile={() => setStep('profile')} userProfile={userProfile} onQuickStart={handleQuickStart} />;
};

export default App;