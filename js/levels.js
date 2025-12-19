export const Levels = [
    {
        birds: ['red', 'red', 'yellow'],
        pigs: [
            { x: 800, y: 530 }, // Calculated: Ground 700. Structure base is at 690 (700-20/2). 
                                // Left Structure: Base (700-20/2 = 690). Pillars on top of 680? No.
                                // Let's use strict stacking.
                                // Ground Top: 700.
                                // Item 1 (h=20): Center Y = 700 - 10 = 690.
                                // Item 2 (h=60): Center Y = 690 - 10 - 30 = 650.
                                // Pig (r=20): Center Y = 680 - 20 = 660. (If on base)
        ],
        blocks: [
            // Left Structure
            // Base Plank
            { x: 800, y: 690, w: 100, h: 20, type: 'wood' },
            // Pillars
            { x: 760, y: 650, w: 20, h: 60, type: 'wood' },
            { x: 840, y: 650, w: 20, h: 60, type: 'wood' },
            // Roof
            { x: 800, y: 610, w: 100, h: 20, type: 'wood' },
            
            // Right Structure (Taller)
            // Base
            { x: 1000, y: 690, w: 120, h: 20, type: 'stone' },
            // Pillars
            { x: 960, y: 630, w: 20, h: 100, type: 'stone' },
            { x: 1040, y: 630, w: 20, h: 100, type: 'stone' },
            // Middle Plank
            { x: 1000, y: 570, w: 120, h: 20, type: 'stone' },
            // Top Glass Pillars
            { x: 980, y: 530, w: 10, h: 60, type: 'glass' },
            { x: 1020, y: 530, w: 10, h: 60, type: 'glass' },
            // Top Plank
            { x: 1000, y: 495, w: 80, h: 10, type: 'wood' }
        ]
    },
    {
        birds: ['yellow', 'black', 'red'],
        pigs: [
            { x: 850, y: 590 },
            { x: 950, y: 590 },
            { x: 750, y: 650 }
        ],
        blocks: [
            // Center High Tower
            // Base
            { x: 850, y: 690, w: 150, h: 20, type: 'stone' },
            // Pillars L1
            { x: 800, y: 630, w: 20, h: 100, type: 'stone' },
            { x: 900, y: 630, w: 20, h: 100, type: 'stone' },
            // Floor L1
            { x: 850, y: 570, w: 150, h: 20, type: 'wood' },
            
            // Pillars L2
            { x: 820, y: 510, w: 20, h: 100, type: 'wood' },
            { x: 880, y: 510, w: 20, h: 100, type: 'wood' },
            // Roof
            { x: 850, y: 450, w: 120, h: 20, type: 'glass' },
            
            // Right Fortress
            { x: 950, y: 690, w: 100, h: 20, type: 'wood' },
            { x: 950, y: 640, w: 20, h: 80, type: 'glass' },
            
            // Left Guard
            { x: 750, y: 690, w: 80, h: 20, type: 'wood' } // Just a base
        ]
    },
    {
        birds: ['black', 'yellow', 'black', 'red'],
        pigs: [
            { x: 800, y: 550 },
            { x: 900, y: 550 },
            { x: 1000, y: 550 },
            { x: 900, y: 390 } // Top Pig
        ],
        blocks: [
            // Massive Pyramid Base
            { x: 900, y: 680, w: 400, h: 40, type: 'stone' },
            
            // Layer 1
            { x: 800, y: 630, w: 80, h: 60, type: 'stone' },
            { x: 900, y: 630, w: 80, h: 60, type: 'wood' },
            { x: 1000, y: 630, w: 80, h: 60, type: 'glass' },
            
            // Layer 2 Base
            { x: 900, y: 590, w: 300, h: 20, type: 'wood' },
            
            // Layer 2 Pillars
            { x: 850, y: 530, w: 20, h: 100, type: 'wood' },
            { x: 950, y: 530, w: 20, h: 100, type: 'stone' },
            
            // Layer 3 Base
            { x: 900, y: 470, w: 180, h: 20, type: 'stone' },
            
            // Layer 3 Pillars
            { x: 860, y: 410, w: 10, h: 100, type: 'glass' },
            { x: 940, y: 410, w: 10, h: 100, type: 'glass' },
            
            // Roof
            { x: 900, y: 355, w: 150, h: 10, type: 'wood' }
        ]
    }
];