import type { LucideIcon } from 'lucide-react';

export type Undertone = 'warm' | 'cool' | 'neutral';

export type Step = 'landing' | 'analyzing' | 'select-event' | 'result' | 'profile';

export type StylePreference = 'Classic' | 'Modern' | 'Bold' | 'Minimalist';

export interface UserProfile {
    name: string;
    skinTone: Undertone;
    stylePreference: StylePreference;
}

export interface OutfitSuggestion {
    shirt: string;
    pant: string;
    shoes: string;
    tip: string;
}

export interface ToneRecommendation {
    main: OutfitSuggestion;
    alternatives: OutfitSuggestion[];
}

export interface OccasionRule {
    label: string;
    iconName: 'Crown' | 'Briefcase' | 'Music' | 'Coffee';
    warm: ToneRecommendation;
    cool: ToneRecommendation;
    neutral: ToneRecommendation;
}

export type OutfitRules = Record<string, OccasionRule>;