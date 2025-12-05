import React, { useEffect, useState } from 'react';
import { Undertone } from '../types';
import { GoogleGenAI, Type } from "@google/genai";

interface AnalyzingScreenProps {
    image: string;
    onComplete: (detectedTone: Undertone) => void;
}

const AnalyzingScreen: React.FC<AnalyzingScreenProps> = ({ image, onComplete }) => {
    const [progress, setProgress] = useState(0);
    const [statusText, setStatusText] = useState("Initializing vision model...");

    useEffect(() => {
        let isMounted = true;
        
        const analyze = async () => {
            // UX Progress Animation
            const progressInterval = setInterval(() => {
                if (isMounted) setProgress(p => Math.min(p + 2, 90));
            }, 100);

            try {
                // Prepare the image data (strip the data:image/png;base64, prefix)
                const base64Data = image.split(',')[1];
                
                const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
                
                setStatusText("Scanning facial pigmentation...");
                
                const response = await ai.models.generateContent({
                    model: 'gemini-3-pro-preview',
                    contents: {
                        parts: [
                            {
                                inlineData: {
                                    mimeType: 'image/jpeg', // Assuming jpeg/png, API handles standard types
                                    data: base64Data
                                }
                            },
                            {
                                text: "Analyze the skin tone of the person in this image. Determine if their undertone is 'warm', 'cool', or 'neutral'. Return ONLY a JSON object with the property 'undertone'."
                            }
                        ]
                    },
                    config: {
                        responseMimeType: "application/json",
                        responseSchema: {
                            type: Type.OBJECT,
                            properties: {
                                undertone: {
                                    type: Type.STRING,
                                    enum: ['warm', 'cool', 'neutral']
                                }
                            }
                        }
                    }
                });

                if (!isMounted) return;

                const result = JSON.parse(response.text || "{}");
                const detected: Undertone = result.undertone || 'neutral';

                setStatusText("Finalizing analysis...");
                setProgress(100);
                clearInterval(progressInterval);

                setTimeout(() => {
                    if (isMounted) onComplete(detected);
                }, 800);

            } catch (error) {
                console.error("Gemini Analysis Failed:", error);
                // Fallback to neutral if API fails
                setStatusText("Analysis failed. Defaulting...");
                setProgress(100);
                setTimeout(() => {
                    if (isMounted) onComplete('neutral');
                }, 1000);
            }
        };

        analyze();

        return () => { isMounted = false; };
    }, [image, onComplete]);

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white p-6">
            <div className="relative w-full max-w-xs aspect-square rounded-2xl overflow-hidden mb-6 border-4 border-gray-700 shadow-2xl">
                <img src={image} alt="Analyzing" className="w-full h-full object-cover opacity-60" />
                <div className="absolute top-0 left-0 w-full h-1 bg-purple-500 shadow-[0_0_20px_#a855f7] scanning-line"></div>
                
                {/* Visual indicator of the analysis region */}
                <div className="absolute inset-0 border-2 border-dashed border-purple-500/30 m-[10%] rounded-lg animate-pulse"></div>
            </div>
            
            <h2 className="text-2xl font-bold animate-pulse">Analyzing with Gemini AI...</h2>
            
            <div className="w-64 h-2 bg-gray-700 rounded-full mt-6 overflow-hidden">
                <div 
                    className="h-full bg-purple-500 transition-all duration-300 ease-out"
                    style={{ width: `${progress}%` }}
                ></div>
            </div>

            <p className="text-gray-400 mt-4 text-sm font-mono h-6 text-center">
                {statusText}
            </p>
        </div>
    );
};

export default AnalyzingScreen;