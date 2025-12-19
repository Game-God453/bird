export class Bird {
    constructor(x, y, type) {
        this.type = type;
        this.radius = 20;
        this.specialUsed = false;
        
        const options = {
            restitution: 0.6,
            density: 0.002, // Heavier than wood
            friction: 0.5,
            label: 'bird',
            collisionFilter: {
                category: 0x0002 // Holdable by mouse
            },
            render: {
                visible: false // We draw manually
            }
        };

        if (type === 'yellow') {
            // Triangle physics body is approximation, or use circle for physics but draw triangle
            // Using circle for physics is smoother for rolling
            this.radius = 18;
            options.density = 0.0015;
        } else if (type === 'black') {
            this.radius = 25;
            options.density = 0.003; // Heavy
        }

        this.body = Matter.Bodies.circle(x, y, this.radius, options);
        this.body.plugin = { bird: this }; // Link back to instance
    }

    activateSpecial(engine) {
        if (this.specialUsed) return;
        this.specialUsed = true;

        if (this.type === 'yellow') {
            // Speed boost
            Matter.Body.setVelocity(this.body, {
                x: this.body.velocity.x * 2.5,
                y: this.body.velocity.y * 2.5
            });
            SoundUtils.play('bird_yell');
        } else if (this.type === 'black') {
            // Explode
            this.explode(engine);
        }
    }

    explode(engine) {
        // Apply explosion force
        const bodies = Matter.Composite.allBodies(engine.world);
        const explosionRange = 150;
        const explosionForce = 0.5;

        bodies.forEach(body => {
            if (body === this.body || body.isStatic) return;

            const distanceVector = Matter.Vector.sub(body.position, this.body.position);
            const distance = Matter.Vector.magnitude(distanceVector);

            if (distance < explosionRange) {
                const forceMagnitude = (1 - distance / explosionRange) * explosionForce;
                const force = Matter.Vector.mult(Matter.Vector.normalise(distanceVector), forceMagnitude);
                Matter.Body.applyForce(body, body.position, force);
            }
        });
        
        // Visual effect (handled by game loop/particle system ideally, but we can set a flag)
        this.shouldExplode = true; // Game loop checks this to spawn particles
        SoundUtils.play('explosion');
        
        // Remove self
        // Note: Actual removal should happen in Game loop to avoid physics issues mid-step
    }
}