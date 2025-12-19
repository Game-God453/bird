export class Slingshot {
    constructor(x, y, engine) {
        this.x = x;
        this.y = y;
        this.engine = engine;
        this.sling = null;
        this.maxStretch = 120; // Maximum stretch distance
    }

    attach(birdBody) {
        this.sling = Matter.Constraint.create({
            pointA: { x: this.x, y: this.y },
            bodyB: birdBody,
            stiffness: 0.05,
            length: 10,
            render: {
                visible: false
            }
        });
        Matter.World.add(this.engine.world, this.sling);
    }

    fly() {
        if (this.sling) {
            this.sling.bodyB = null;
            Matter.World.remove(this.engine.world, this.sling);
            this.sling = null;
        }
    }
    
    getBird() {
        return this.sling ? this.sling.bodyB : null;
    }
}