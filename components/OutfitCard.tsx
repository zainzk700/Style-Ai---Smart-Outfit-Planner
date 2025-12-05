import React from 'react';
import { Shirt, Footprints, Columns } from 'lucide-react';

interface OutfitCardProps {
    item: string;
    color: string;
    iconType: 'Shirt' | 'Columns' | 'Footprints';
}

const OutfitCard: React.FC<OutfitCardProps> = ({ item, color, iconType }) => {
    
    const getIcon = () => {
        switch (iconType) {
            case 'Shirt': return <Shirt size={24} />;
            case 'Columns': return <Columns size={24} />;
            case 'Footprints': return <Footprints size={24} />;
            default: return <Shirt size={24} />;
        }
    };

    return (
        <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4 hover:shadow-md transition">
            <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-purple-600">
                {getIcon()}
            </div>
            <div>
                <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider">{item}</h4>
                <p className="font-bold text-lg text-gray-900">{color}</p>
            </div>
        </div>
    );
};

export default OutfitCard;