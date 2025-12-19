export class Obstacle {
    constructor(x, y, w, h, type) {
        this.w = w;
        this.h = h;
        this.type = type; // wood, stone, glass
        
        let density = 0.001;
        let friction = 0.5;

        if (type === 'wood') {
            density = 0.001;
        } else if (type === 'stone') {
            density = 0.0025;
        } else if (type === 'glass') {
            density = 0.0005;
            friction = 0.1;
        }

        const options = {
            restitution: 0.1,
            density: density,
            friction: friction,
            label: 'obstacle',
            render: {
                visible: false
            }
        };

        this.body = Matter.Bodies.rectangle(x, y, w, h, options);
        this.body.plugin = { obstacle: this };
    }
}