import { Bird } from './entities/Bird.js';
import { Pig } from './entities/Pig.js';
import { Obstacle } from './entities/Obstacle.js';
import { Slingshot } from './entities/Slingshot.js';
import { RenderUtils } from './utils/RenderUtils.js';
import { ParticleSystem } from './utils/ParticleSystem.js';
import { SoundUtils } from './utils/SoundUtils.js';
import { Levels } from './levels.js';

export class Game {
    constructor() {
        this.canvas = document.getElementById('world');
        this.ctx = this.canvas.getContext('2d');
        this.scoreElement = document.getElementById('score');
        this.levelElement = document.getElementById('level');
        this.resetBtn = document.getElementById('reset-btn');

        this.engine = Matter.Engine.create();
        this.world = this.engine.world;
        this.runner = Matter.Runner.create();

        this.render = Matter.Render.create({
            canvas: this.canvas,
            engine: this.engine,
            options: {
                width: 1280,
                height: 720,
                wireframes: false,
                background: 'transparent'
            }
        });

        this.mouse = Matter.Mouse.create(this.canvas);
        this.mouseConstraint = Matter.MouseConstraint.create(this.engine, {
            mouse: this.mouse,
            constraint: {
                stiffness: 0.2,
                render: { visible: false }
            },
            collisionFilter: {
                mask: 0x0002 // Only interact with holdable birds
            }
        });

        this.particleSystem = new ParticleSystem();
        this.currentLevelIndex = 0;
        this.score = 0;
        this.entities = [];
        this.birds = [];
        this.currentBird = null;
        this.slingshot = new Slingshot(200, 500, this.engine);
        this.isFiring = false;

        this.setupEvents();
        this.startLevel(0);
        
        Matter.Runner.run(this.runner, this.engine);
        Matter.Render.run(this.render);

        this.loop();
    }

    setupEvents() {
        Matter.Events.on(this.render, 'afterRender', () => this.draw());
        
        // Game Loop Update for specific logic
        Matter.Events.on(this.engine, 'beforeUpdate', () => {
             // Slingshot stretch limit logic
             if (this.slingshot.sling && this.slingshot.sling.bodyB) {
                 const bird = this.slingshot.sling.bodyB;
                 const anchor = this.slingshot.sling.pointA;
                 const dx = bird.position.x - anchor.x;
                 const dy = bird.position.y - anchor.y;
                 const distance = Math.sqrt(dx * dx + dy * dy);

                 if (distance > this.slingshot.maxStretch) {
                     const ratio = this.slingshot.maxStretch / distance;
                     const newX = anchor.x + dx * ratio;
                     const newY = anchor.y + dy * ratio;
                     Matter.Body.setPosition(bird, { x: newX, y: newY });
                 }
             }
             
             // Check for explosions
             this.entities.forEach(entity => {
                 if (entity instanceof Bird && entity.shouldExplode) {
                     this.particleSystem.emit(entity.body.position.x, entity.body.position.y, '#ffaa00', 50);
                     this.removeEntity(entity.body);
                 }
             });
        });

        Matter.Events.on(this.mouseConstraint, 'enddrag', (e) => {
            if (e.body === this.currentBird?.body) {
                this.fireBird();
            }
        });

        this.canvas.addEventListener('mousedown', () => {
             if (this.isFiring && this.currentBird) {
                 this.currentBird.activateSpecial(this.engine);
             }
        });

        Matter.Events.on(this.engine, 'collisionStart', (event) => {
            event.pairs.forEach((pair) => {
                const bodyA = pair.bodyA;
                const bodyB = pair.bodyB;
                
                this.checkDamage(bodyA, bodyB);
                this.checkDamage(bodyB, bodyA);

                // Feather effect on bird collision
                if (bodyA.label === 'bird' && impactBody.speed > 2) {
                    const color = bodyA.plugin.bird.type === 'red' ? '#ff0000' : 
                                 bodyA.plugin.bird.type === 'yellow' ? '#ffd700' : '#333';
                    this.particleSystem.emit(bodyA.position.x, bodyA.position.y, color, 5, 'feather');
                }
                if (bodyB.label === 'bird' && impactBody.speed > 2) {
                    const color = bodyB.plugin.bird.type === 'red' ? '#ff0000' : 
                                 bodyB.plugin.bird.type === 'yellow' ? '#ffd700' : '#333';
                    this.particleSystem.emit(bodyB.position.x, bodyB.position.y, color, 5, 'feather');
                }
            });
        });

        this.resetBtn.addEventListener('click', () => {
            this.startLevel(this.currentLevelIndex);
        });
    }

    checkDamage(body, impactBody) {
        const speed = impactBody.speed;
        
        if (body.label === 'pig') {
            if (speed > 2) {
                const pig = body.plugin.pig;
                pig.hp -= speed * 2;
                if (pig.hp <= 0) {
                    this.particleSystem.emit(body.position.x, body.position.y, '#7cbd7c', 20);
                    this.removeEntity(body);
                    this.score += 500;
                    this.updateUI();
                    this.checkWin();
                    SoundUtils.play('pig_destroy');
                } else {
                    SoundUtils.play('impact_wood');
                }
            }
        } else if (body.label === 'obstacle') {
             if (speed > 4) {
                 this.particleSystem.emit(body.position.x, body.position.y, '#aaa', 5);
                 this.score += 10;
                 this.updateUI();
                 SoundUtils.play('impact_stone');
             }
        }
    }

    removeEntity(body) {
        Matter.World.remove(this.world, body);
        this.entities = this.entities.filter(e => e.body !== body);
    }

    startLevel(index) {
        if (index >= Levels.length) index = 0;
        this.currentLevelIndex = index;
        
        Matter.World.clear(this.world);
        Matter.Engine.clear(this.engine);
        this.entities = [];
        this.birds = [];
        this.currentBird = null;
        this.isFiring = false;

        this.addBoundaries();
        Matter.World.add(this.world, this.mouseConstraint);

        const levelData = Levels[index];
        
        levelData.pigs.forEach(p => {
            const pig = new Pig(p.x, p.y);
            this.entities.push(pig);
            Matter.World.add(this.world, pig.body);
        });

        levelData.blocks.forEach(b => {
            const block = new Obstacle(b.x, b.y, b.w, b.h, b.type);
            this.entities.push(block);
            Matter.World.add(this.world, block.body);
        });

        levelData.birds.forEach(type => {
            this.birds.push(type);
        });

        this.nextBird();
        this.updateUI();
    }

    addBoundaries() {
        const ground = Matter.Bodies.rectangle(640, 710, 2000, 20, { 
            isStatic: true, 
            label: 'ground',
            render: { visible: false }
        });
        const leftWall = Matter.Bodies.rectangle(-100, 360, 200, 2000, { isStatic: true, label: 'wall' });
        const rightWall = Matter.Bodies.rectangle(1380, 360, 200, 2000, { isStatic: true, label: 'wall' });
        
        Matter.World.add(this.world, [ground, leftWall, rightWall]);
    }

    nextBird() {
        if (this.birds.length === 0) {
            setTimeout(() => this.checkWin(), 3000);
            return;
        }

        // Check if there is already a bird on the slingshot
        if (this.slingshot.getBird()) {
            return;
        }

        const type = this.birds.shift();
        const bird = new Bird(200, 500, type);
        this.currentBird = bird;
        this.entities.push(bird);
        Matter.World.add(this.world, bird.body);
        this.slingshot.attach(bird.body);
        this.isFiring = false;
    }

    fireBird() {
        this.isFiring = true;
        const bird = this.currentBird.body;
        
        // Prevent mouse from grabbing it again
        bird.collisionFilter.category = 0x0004;

        // Manual Launch Physics for consistency
        const anchor = { x: 200, y: 500 };
        const dx = anchor.x - bird.position.x;
        const dy = anchor.y - bird.position.y;
        
        // Velocity multiplier - tune for "power"
        const velocityMultiplier = 0.15; 
        Matter.Body.setVelocity(bird, {
            x: dx * velocityMultiplier,
            y: dy * velocityMultiplier
        });

        // Release constraint immediately
        this.slingshot.fly();
        
        SoundUtils.play('sling_release');

        setTimeout(() => {
            if (this.currentBird) {
                this.nextBird();
            }
        }, 5000);
    }

    checkWin() {
        const pigs = this.entities.filter(e => e instanceof Pig && e.body.position.y < 720);
        if (pigs.length === 0) {
            setTimeout(() => {
                alert('Level Cleared!');
                this.startLevel(this.currentLevelIndex + 1);
            }, 1000);
        } else if (this.birds.length === 0 && !this.currentBird) {
            setTimeout(() => {
                 const pigsAlive = this.entities.filter(e => e instanceof Pig && e.body.position.y < 720);
                 if (pigsAlive.length > 0) {
                     alert('Level Failed! Try Again.');
                     this.startLevel(this.currentLevelIndex);
                 }
            }, 2000);
        }
    }

    updateUI() {
        this.scoreElement.innerText = this.score;
        this.levelElement.innerText = this.currentLevelIndex + 1;
    }

    draw() {
        const ctx = this.ctx;
        
        // Draw Background
        RenderUtils.drawBackground(ctx, this.canvas.width, this.canvas.height);

        // Draw Slingshot (Back)
        if (this.slingshot.sling && this.slingshot.sling.bodyB) {
             const birdPos = this.slingshot.sling.bodyB.position;
             const anchor = this.slingshot.sling.pointA;
             
             ctx.beginPath();
             ctx.lineWidth = 4;
             ctx.strokeStyle = '#301608';
             ctx.moveTo(anchor.x - 10, anchor.y);
             ctx.lineTo(birdPos.x, birdPos.y);
             ctx.stroke();
        }

        this.entities.forEach(entity => {
            const pos = entity.body.position;
            const angle = entity.body.angle;
            
            if (entity instanceof Bird) {
                RenderUtils.drawBird(ctx, pos.x, pos.y, entity.radius, entity.type, angle);
            } else if (entity instanceof Pig) {
                RenderUtils.drawPig(ctx, pos.x, pos.y, entity.radius, angle);
            } else if (entity instanceof Obstacle) {
                RenderUtils.drawBlock(ctx, pos.x, pos.y, entity.w, entity.h, angle, entity.type);
            }
        });
        
        this.particleSystem.draw(ctx);

        // Draw Slingshot (Front)
        const anchor = { x: 200, y: 500 };
        
        if (this.slingshot.sling && this.slingshot.sling.bodyB) {
             const birdPos = this.slingshot.sling.bodyB.position;
             ctx.beginPath();
             ctx.lineWidth = 4;
             ctx.strokeStyle = '#301608';
             ctx.moveTo(anchor.x + 10, anchor.y);
             ctx.lineTo(birdPos.x, birdPos.y);
             ctx.stroke();
        }

        ctx.fillStyle = '#8b4513';
        ctx.fillRect(anchor.x - 5, anchor.y, 10, 200);
        ctx.beginPath();
        ctx.lineWidth = 8;
        ctx.strokeStyle = '#8b4513';
        ctx.moveTo(anchor.x, anchor.y + 50);
        ctx.lineTo(anchor.x - 20, anchor.y);
        ctx.stroke();
        
        ctx.beginPath();
        ctx.moveTo(anchor.x, anchor.y + 50);
        ctx.lineTo(anchor.x + 20, anchor.y);
        ctx.stroke();

        ctx.fillStyle = '#4CAF50';
        ctx.fillRect(0, 700, 1280, 20);
        ctx.fillStyle = '#66BB6A';
        ctx.fillRect(0, 690, 1280, 10);
    }
    
    loop() {
        this.particleSystem.update();
        requestAnimationFrame(() => this.loop());
    }
}