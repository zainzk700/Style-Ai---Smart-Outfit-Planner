import React, { useEffect, useState } from 'react';
import { X, Sparkles, ArrowDown, RefreshCw, Share2, Shirt, Columns, Footprints, Twitter, Facebook, Instagram, Loader2 } from 'lucide-react';
import OutfitCard from './OutfitCard';
import { Undertone, OutfitSuggestion } from '../types';
import { OUTFIT_RULES } from '../constants';
import { GoogleGenAI, Type } from "@google/genai";

interface ResultScreenProps {
    image: string;
    undertone: Undertone;
    occasionKey: string;
    onReset: () => void;
    onRetry: () => void;
}

interface ToneRecommendation {
    main: OutfitSuggestion;
    alternatives: OutfitSuggestion[];
}

const ResultScreen: React.FC<ResultScreenProps> = ({ image, undertone, occasionKey, onReset, onRetry }) => {
    const eventInfo = OUTFIT_RULES[occasionKey];
    const [loading, setLoading] = useState(true);
    const [recommendation, setRecommendation] = useState<ToneRecommendation | null>(null);

    useEffect(() => {
        let isMounted = true;

        const generateOutfit = async () => {
            try {
                const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
                
                // Using Gemini 3 Pro with Thinking Mode for complex reasoning on color theory and style
                const response = await ai.models.generateContent({
                    model: 'gemini-3-pro-preview',
                    contents: {
                        parts: [{
                            text: `You are a high-end personal stylist. 
                            The user has a '${undertone}' skin undertone.
                            The occasion is '${eventInfo.label}'.
                            
                            Create a highly specific, fashionable outfit recommendation that perfectly complements their skin tone for this specific occasion.
                            Explain the color theory in the 'tip'.
                            
                            Provide 1 main recommendation and 1 alternative option.`
                        }]
                    },
                    config: {
                        // High thinking budget for complex color theory reasoning
                        thinkingConfig: { thinkingBudget: 32768 },
                        responseMimeType: "application/json",
                        responseSchema: {
                            type: Type.OBJECT,
                            properties: {
                                main: {
                                    type: Type.OBJECT,
                                    properties: {
                                        shirt: { type: Type.STRING },
                                        pant: { type: Type.STRING },
                                        shoes: { type: Type.STRING },
                                        tip: { type: Type.STRING }
                                    }
                                },
                                alternatives: {
                                    type: Type.ARRAY,
                                    items: {
                                        type: Type.OBJECT,
                                        properties: {
                                            shirt: { type: Type.STRING },
                                            pant: { type: Type.STRING },
                                            shoes: { type: Type.STRING },
                                            tip: { type: Type.STRING }
                                        }
                                    }
                                }
                            }
                        }
                    }
                });

                if (isMounted) {
                    const data = JSON.parse(response.text || "{}");
                    setRecommendation(data);
                    setLoading(false);
                }

            } catch (error) {
                console.error("Gemini Generation Failed:", error);
                // Fallback to static rules if AI fails
                if (isMounted) {
                    setRecommendation(OUTFIT_RULES[occasionKey][undertone]);
                    setLoading(false);
                }
            }
        };

        generateOutfit();

        return () => { isMounted = false; };
    }, [undertone, occasionKey, eventInfo.label]);


    // Loading State
    if (loading || !recommendation) {
        return (
            <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6 text-center">
                <div className="bg-white p-4 rounded-full shadow-lg mb-6 animate-spin">
                    <Loader2 className="text-purple-600" size={32} />
                </div>
                <h2 className="text-2xl font-bold serif text-gray-900 mb-2">Curating Your Look</h2>
                <p className="text-gray-500 max-w-xs mx-auto">
                    Gemini is thinking... analyzing color theory for {undertone} tones and {eventInfo.label.toLowerCase()} trends.
                </p>
            </div>
        );
    }

    const { main, alternatives } = recommendation;
    const shareText = `Look for ${eventInfo.label}:\n\n👕 ${main.shirt}\n👖 ${main.pant}\n👟 ${main.shoes}\n\n💡 Tip: ${main.tip}`;
    const shareUrl = window.location.href;

    const handleShare = async () => {
        if (navigator.share) {
            try {
                await navigator.share({
                    title: 'My StyleAI Outfit',
                    text: shareText,
                    url: shareUrl,
                });
            } catch (error) {
                console.log('Error sharing', error);
            }
        } else {
            copyToClipboard();
        }
    };

    const copyToClipboard = async () => {
        try {
            await navigator.clipboard.writeText(shareText);
            alert("Outfit details copied to clipboard!");
        } catch (err) {
            console.error('Failed to copy: ', err);
        }
    };

    const handleTwitterShare = () => {
        const text = encodeURIComponent(shareText);
        const url = encodeURIComponent(shareUrl);
        window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, '_blank');
    };

    const handleFacebookShare = () => {
        const url = encodeURIComponent(shareUrl);
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, '_blank');
    };

    const handleInstagramShare = () => {
        navigator.clipboard.writeText(shareText).then(() => {
            alert("Outfit text copied! Open Instagram to paste and share.");
        });
    };

    return (
        <div className="min-h-screen bg-gray-50 pb-12">
            {/* Header Image Area */}
            <div className="relative h-72 bg-gray-900 rounded-b-[2.5rem] overflow-hidden shadow-xl">
                <img src={image} alt="User" className="w-full h-full object-cover opacity-50" />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent"></div>
                
                <div className="absolute bottom-8 left-6 right-6 text-center">
                    <span className="px-4 py-1.5 bg-purple-600 text-white text-xs font-bold rounded-full mb-3 inline-block uppercase tracking-wider shadow-lg">
                        {undertone} Tone Match
                    </span>
                    <h1 className="text-3xl text-white font-bold serif leading-tight">Best Look for {eventInfo.label.split('/')[0]}</h1>
                </div>
                
                <button onClick={onReset} className="absolute top-6 right-6 bg-white/20 backdrop-blur-md p-2 rounded-full text-white hover:bg-white hover:text-black transition">
                    <X size={24} />
                </button>
            </div>

            {/* Main Content Container */}
            <div className="max-w-xl mx-auto px-6 -mt-4 relative z-10 space-y-4">
                
                {/* Tip Box */}
                <div className="bg-gray-800 text-purple-100 p-5 rounded-2xl shadow-lg flex gap-4 items-start border border-gray-700">
                    <Sparkles className="shrink-0 mt-1 text-purple-400" />
                    <p className="text-sm italic leading-relaxed">"{main.tip}"</p>
                </div>

                {/* Main Recommendation */}
                <h3 className="text-gray-400 font-bold text-xs uppercase tracking-widest mt-6 mb-2 ml-1">Primary Recommendation</h3>
                
                <OutfitCard 
                    iconType="Shirt" 
                    item="Top / Shirt" 
                    color={main.shirt} 
                />
                
                <div className="flex justify-center text-gray-300">
                    <ArrowDown size={24} />
                </div>

                <OutfitCard 
                    iconType="Columns"
                    item="Bottom / Pants" 
                    color={main.pant} 
                />

                <div className="flex justify-center text-gray-300">
                    <ArrowDown size={24} />
                </div>

                <OutfitCard 
                    iconType="Footprints" 
                    item="Shoes / Footwear" 
                    color={main.shoes} 
                />

                {/* Alternative Suggestions Section */}
                {alternatives && alternatives.length > 0 && (
                    <div className="mt-8">
                        <div className="flex items-center gap-4 mb-4">
                            <div className="h-px bg-gray-200 flex-1"></div>
                            <h3 className="font-serif text-lg font-bold text-gray-800">Alternative Options</h3>
                            <div className="h-px bg-gray-200 flex-1"></div>
                        </div>

                        {alternatives.map((alt, idx) => (
                            <div key={idx} className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm mb-4 hover:shadow-md transition">
                                <div className="font-bold text-purple-600 text-xs mb-3 uppercase tracking-wide">Option {idx + 1}</div>
                                <div className="space-y-3">
                                    <div className="flex gap-3 items-start">
                                        <div className="mt-0.5 text-gray-400"><Shirt size={16} /></div>
                                        <span className="text-gray-800 text-sm font-medium leading-tight">{alt.shirt}</span>
                                    </div>
                                    <div className="flex gap-3 items-start">
                                        <div className="mt-0.5 text-gray-400"><Columns size={16} /></div>
                                        <span className="text-gray-800 text-sm font-medium leading-tight">{alt.pant}</span>
                                    </div>
                                     <div className="flex gap-3 items-start">
                                        <div className="mt-0.5 text-gray-400"><Footprints size={16} /></div>
                                        <span className="text-gray-800 text-sm font-medium leading-tight">{alt.shoes}</span>
                                    </div>
                                </div>
                                <p className="text-xs text-gray-500 mt-4 italic border-t border-gray-100 pt-3">
                                    <span className="font-bold not-italic text-gray-400 mr-1">Why:</span> 
                                    {alt.tip}
                                </p>
                            </div>
                        ))}
                    </div>
                )}

                {/* Buttons */}
                <div className="flex flex-col gap-3 mt-8">
                    <button 
                        onClick={handleShare}
                        className="w-full py-4 bg-purple-600 text-white font-bold rounded-xl hover:bg-purple-700 transition flex items-center justify-center gap-2 shadow-lg active:scale-[0.98]"
                    >
                        <Share2 size={18} /> Share Outfit
                    </button>

                    {/* Social Share Grid */}
                    <div className="grid grid-cols-3 gap-3">
                        <button 
                            onClick={handleTwitterShare}
                            className="py-3 bg-sky-500 text-white rounded-xl font-bold flex flex-col items-center justify-center text-xs gap-1 hover:bg-sky-600 transition shadow-sm"
                        >
                            <Twitter size={20} /> Twitter
                        </button>
                        <button 
                            onClick={handleFacebookShare}
                            className="py-3 bg-blue-700 text-white rounded-xl font-bold flex flex-col items-center justify-center text-xs gap-1 hover:bg-blue-800 transition shadow-sm"
                        >
                            <Facebook size={20} /> Facebook
                        </button>
                        <button 
                            onClick={handleInstagramShare}
                            className="py-3 bg-gradient-to-tr from-yellow-500 via-pink-600 to-purple-700 text-white rounded-xl font-bold flex flex-col items-center justify-center text-xs gap-1 hover:opacity-90 transition shadow-sm"
                        >
                            <Instagram size={20} /> Instagram
                        </button>
                    </div>

                    <button 
                        onClick={onRetry} 
                        className="w-full py-4 mt-2 bg-white border border-gray-200 text-gray-600 font-bold rounded-xl hover:bg-gray-50 hover:text-purple-600 transition flex items-center justify-center gap-2"
                    >
                        <RefreshCw size={18} /> Try Another Event
                    </button>
                </div>

            </div>
        </div>
    );
};

export default ResultScreen;