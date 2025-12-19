export class Pig {
    constructor(x, y) {
        this.radius = 20;
        this.hp = 10; // Hit points (velocity threshold)
        
        const options = {
            restitution: 0.4,
            density: 0.001,
            friction: 0.5,
            label: 'pig',
            render: {
                visible: false
            }
        };

        this.body = Matter.Bodies.circle(x, y, this.radius, options);
        this.body.plugin = { pig: this };
    }

    takeDamage(velocity) {
        // Damage logic will be handled in collision event
        // But we can store state here
    }
}