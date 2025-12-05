import { OutfitRules } from './types';

export const OUTFIT_RULES: OutfitRules = {
    wedding: {
        label: "Wedding / Formal",
        iconName: "Crown",
        warm: {
            main: {
                shirt: "Cream Silk Kurta or Deep Maroon Velvet Sherwani",
                pant: "Fitted Beige Churidars or Straight White Trousers",
                shoes: "Embroidered Brown Mojaris or Tan Leather Loafers",
                tip: "Gold accents and rich embroidery will make your skin glow."
            },
            alternatives: [
                {
                    shirt: "Mustard Gold Bandhgala Jacket",
                    pant: "Off-White Jodhpuri Pants",
                    shoes: "Dark Brown Monk Straps",
                    tip: "Earthy yellows bring out the warmth in your complexion."
                }
            ]
        },
        cool: {
            main: {
                shirt: "Crisp White Cotton Silk Shirt or Navy Blue Bandhgala",
                pant: "Slim-fit Black Formal Trousers or White Linen Pants",
                shoes: "Black Patent Leather Oxfords or Silver-accented Loafers",
                tip: "Silver cufflinks and cool tones give you a royal look."
            },
            alternatives: [
                {
                    shirt: "Charcoal Grey Three-Piece Suit",
                    pant: "Matching Charcoal Trousers",
                    shoes: "Black Leather Derbys",
                    tip: "Monochrome grey creates a sharp, modern silhouette for cool tones."
                }
            ]
        },
        neutral: {
            main: {
                shirt: "Soft Pastel Pink Linen Shirt or Mint Green Silk Kurta",
                pant: "Off-White Pleated Trousers or Cream Pajama",
                shoes: "Tan Brown Suede Loafers or Beige Mules",
                tip: "Soft and light colors look the best on you."
            },
            alternatives: [
                {
                    shirt: "Emerald Green Satin Kurta",
                    pant: "White Churidar",
                    shoes: "Gold Embroidered Jutties",
                    tip: "Jewel tones like emerald balance perfectly with neutral skin."
                }
            ]
        }
    },
    interview: {
        label: "Job Interview / Office",
        iconName: "Briefcase",
        warm: {
            main: {
                shirt: "Crisp Off-White Cotton Shirt or Light Blue Oxford",
                pant: "Tailored Dark Brown Wool Trousers or Olive Chinos",
                shoes: "Dark Brown Leather Oxfords or Brogues",
                tip: "Avoid stark black; stick to warm earth tones."
            },
            alternatives: [
                {
                    shirt: "Beige Turtleneck (Smart Casual)",
                    pant: "Navy Blue Checkered Trousers",
                    shoes: "Tan Leather Chelsea Boots",
                    tip: "A modern, sophisticated look that highlights warm undertones."
                }
            ]
        },
        cool: {
            main: {
                shirt: "Pure White Poplin Dress Shirt or Icy Blue Herringbone",
                pant: "Slim-fit Black Dress Trousers or Navy Blue Slacks",
                shoes: "Polished Black Formal Derbys or Cap-toe Oxfords",
                tip: "High contrast (Black & White) looks powerful on you."
            },
            alternatives: [
                {
                    shirt: "Light Grey Pinstripe Shirt",
                    pant: "Dark Charcoal Slacks",
                    shoes: "Black Loafers",
                    tip: "Cool greys are professional and harmonize with your skin."
                }
            ]
        },
        neutral: {
            main: {
                shirt: "Light Grey Pin-point Shirt or Subtle Lavender Weave",
                pant: "Charcoal Grey Pleated Trousers or Slate Slacks",
                shoes: "Black Leather Monk Straps or Dark Brown Loafers",
                tip: "A grey suit is your secret weapon."
            },
            alternatives: [
                {
                    shirt: "Classic Navy Blazer over White Shirt",
                    pant: "Khaki Chinos",
                    shoes: "Dark Brown Boat Shoes",
                    tip: "The classic navy/khaki combo works universally well for you."
                }
            ]
        }
    },
    party: {
        label: "Night Out / Party",
        iconName: "Music",
        warm: {
            main: {
                shirt: "Rust Orange Satin Shirt or Mustard Graphic Tee",
                pant: "Dark Indigo Raw Denim Jeans or Slim Corduroys",
                shoes: "Clean White High-top Sneakers or Brown Chelsea Boots",
                tip: "Warm rich colors stand out beautifully at night."
            },
            alternatives: [
                {
                    shirt: "Burgundy Bomber Jacket over Black Tee",
                    pant: "Black Ripped Jeans",
                    shoes: "Black Leather Boots",
                    tip: "Deep reds and dark layers create a moody, stylish vibe."
                }
            ]
        },
        cool: {
            main: {
                shirt: "Royal Blue Silk Shirt or Magenta Knit Polo",
                pant: "Distressed Black Skinny Jeans or Grey Chinos",
                shoes: "Black Leather Chelsea Boots or Combat Boots",
                tip: "Jewel tones and deep colors pop against your skin."
            },
            alternatives: [
                {
                    shirt: "Silver/Grey Satin Button-Down",
                    pant: "Slim Black Trousers",
                    shoes: "Black Velvet Loafers",
                    tip: "Metallic tones look exceptionally sharp on cool skin tones."
                }
            ]
        },
        neutral: {
            main: {
                shirt: "Deep Teal Button-down or Coral Linen Shirt",
                pant: "Dark Grey Slim-fit Jeans or Tapered Trousers",
                shoes: "Minimalist White Leather Sneakers or Grey Suede Boots",
                tip: "You can pull off unique patterns easily."
            },
            alternatives: [
                {
                    shirt: "Mauve Oversized T-Shirt",
                    pant: "Light Wash Carpenter Jeans",
                    shoes: "Chunky Retro Sneakers",
                    tip: "Trendy muted pastels are a safe and stylish bet."
                }
            ]
        }
    },
    casual: {
        label: "Casual / Daily Wear",
        iconName: "Coffee",
        warm: {
            main: {
                shirt: "Olive Green Crew Neck Tee or Beige Pique Polo",
                pant: "Comfortable Khaki Cargo Shorts or Mid-wash Blue Denim",
                shoes: "Brown Leather Sandals or Earth-tone Canvas Slip-ons",
                tip: "Earth tones look natural and effortless on you."
            },
            alternatives: [
                {
                    shirt: "Terracotta Hoodie",
                    pant: "Cream Drawstring Trousers",
                    shoes: "White Canvas Sneakers",
                    tip: "Warm tones in relaxed fabrics look very cohesive."
                }
            ]
        },
        cool: {
            main: {
                shirt: "Heather Grey V-Neck T-Shirt or Crisp White Polo",
                pant: "Black Sweat Shorts or Dark Raw Denim Jeans",
                shoes: "Black Sport Slides or Chunky White Trainers",
                tip: "Cool greys and blues are your go-to style."
            },
            alternatives: [
                {
                    shirt: "Navy Blue Zip-Up Hoodie",
                    pant: "Grey Joggers",
                    shoes: "Technical Running Shoes",
                    tip: "Athleisure in cool blues creates a sleek daily look."
                }
            ]
        },
        neutral: {
            main: {
                shirt: "Soft Pink Heavyweight Cotton Tee or Sage Green Henley",
                pant: "Relaxed Light Wash Vintage Jeans or Linen Shorts",
                shoes: "Light Grey Knit Sneakers or Classic White Court Shoes",
                tip: "Soft pastels look very fresh on you."
            },
            alternatives: [
                {
                    shirt: "Striped Linen Shirt (Open)",
                    pant: "White Tank Top & Navy Shorts",
                    shoes: "Espadrilles",
                    tip: "Mixing basics allows your natural balance to shine."
                }
            ]
        }
    }
};