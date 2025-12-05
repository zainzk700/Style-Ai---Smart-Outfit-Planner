import React, { useRef, useState, useEffect } from 'react';
import { Camera, Upload, X } from 'lucide-react';

interface FileUploadProps {
    onUpload: (image: string) => void;
}

const FileUpload: React.FC<FileUploadProps> = ({ onUpload }) => {
    const inputRef = useRef<HTMLInputElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [isCameraOpen, setIsCameraOpen] = useState(false);
    const [stream, setStream] = useState<MediaStream | null>(null);

    // Cleanup stream on unmount
    useEffect(() => {
        return () => {
            if (stream) {
                stream.getTracks().forEach(track => track.stop());
            }
        };
    }, [stream]);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const reader = new FileReader();
            reader.onload = (ev) => {
                if (ev.target?.result) {
                    onUpload(ev.target.result as string);
                }
            };
            reader.readAsDataURL(e.target.files[0]);
        }
    };

    const startCamera = async (e: React.MouseEvent) => {
        e.stopPropagation();
        try {
            const mediaStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
            setStream(mediaStream);
            setIsCameraOpen(true);
            // Allow state update to render video element before attaching stream
            setTimeout(() => {
                if (videoRef.current) {
                    videoRef.current.srcObject = mediaStream;
                }
            }, 0);
        } catch (err) {
            console.error("Error accessing camera:", err);
            alert("Could not access camera. Please check permissions or use file upload.");
        }
    };

    const stopCamera = () => {
        if (stream) {
            stream.getTracks().forEach(track => track.stop());
            setStream(null);
        }
        setIsCameraOpen(false);
    };

    const capturePhoto = () => {
        if (videoRef.current && canvasRef.current) {
            const video = videoRef.current;
            const canvas = canvasRef.current;
            
            // Set canvas dimensions to match video
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            
            const ctx = canvas.getContext('2d');
            if (ctx) {
                // Draw the video frame to the canvas
                ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
                
                // Convert to data URL
                const dataUrl = canvas.toDataURL('image/png');
                stopCamera();
                onUpload(dataUrl);
            }
        }
    };

    return (
        <div className="w-full">
             <input 
                type="file" 
                ref={inputRef} 
                onChange={handleFileChange} 
                className="hidden" 
                accept="image/*" 
            />

            {!isCameraOpen ? (
                <div className="flex flex-col gap-4">
                    {/* Upload Box */}
                    <div 
                        onClick={() => inputRef.current?.click()} 
                        className="border-2 border-dashed border-purple-300 rounded-2xl p-8 flex flex-col items-center bg-purple-50 cursor-pointer hover:bg-purple-100 transition group"
                    >
                        <div className="bg-white p-4 rounded-full mb-4 shadow-sm group-hover:scale-110 transition">
                            <Upload className="text-purple-600" size={32} />
                        </div>
                        <p className="font-bold text-gray-800 text-lg">Upload Photo</p>
                        <p className="text-sm text-gray-500">Select from gallery</p>
                    </div>
                    
                    {/* Divider */}
                    <div className="flex items-center gap-4">
                        <div className="h-px bg-gray-200 flex-1"></div>
                        <span className="text-gray-400 text-sm font-medium">OR</span>
                        <div className="h-px bg-gray-200 flex-1"></div>
                    </div>

                    {/* Camera Button */}
                    <button 
                        onClick={startCamera}
                        className="w-full py-4 bg-gray-900 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-gray-800 transition shadow-lg active:scale-[0.98]"
                    >
                        <Camera size={20} />
                        Take a Selfie
                    </button>
                </div>
            ) : (
                <div className="relative rounded-2xl overflow-hidden bg-black aspect-[3/4] md:aspect-video shadow-xl border-4 border-gray-900">
                    {/* Mirrored preview for better UX */}
                    <video 
                        ref={videoRef} 
                        autoPlay 
                        playsInline 
                        className="w-full h-full object-cover transform -scale-x-100" 
                    />
                    <canvas ref={canvasRef} className="hidden" />
                    
                    {/* Controls Overlay */}
                    <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent flex justify-center items-center gap-8">
                        <button 
                            onClick={stopCamera}
                            className="p-3 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/40 transition"
                            title="Cancel"
                        >
                            <X size={24} />
                        </button>
                        
                        <button 
                            onClick={capturePhoto}
                            className="p-1 rounded-full border-4 border-white/80 hover:scale-105 transition active:scale-95"
                            title="Capture Photo"
                        >
                            <div className="w-16 h-16 bg-white rounded-full border-4 border-transparent"></div>
                        </button>

                        <div className="w-12"></div> {/* Spacer to balance the X button */}
                    </div>
                </div>
            )}
        </div>
    );
};

export default FileUpload;