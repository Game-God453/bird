export const RenderUtils = {
    drawBackground: (ctx, width, height) => {
        // Sky Gradient
        const gradient = ctx.createLinearGradient(0, 0, 0, height);
        gradient.addColorStop(0, '#87CEEB'); // Sky Blue
        gradient.addColorStop(0.8, '#E0F7FA'); // Light Blue
        gradient.addColorStop(1, '#FFFFFF');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, width, height);

        // Sun
        ctx.save();
        ctx.translate(width * 0.8, height * 0.2);
        const sunGrad = ctx.createRadialGradient(0, 0, 10, 0, 0, 60);
        sunGrad.addColorStop(0, '#FFF9C4');
        sunGrad.addColorStop(1, 'rgba(255, 235, 59, 0)');
        ctx.fillStyle = sunGrad;
        ctx.beginPath();
        ctx.arc(0, 0, 60, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Mountains (Parallax-ish feel)
        ctx.fillStyle = '#9FA8DA'; // Distant mountains
        ctx.beginPath();
        ctx.moveTo(0, height - 100);
        ctx.bezierCurveTo(width * 0.2, height - 300, width * 0.4, height - 100, width * 0.5, height - 150);
        ctx.bezierCurveTo(width * 0.7, height - 300, width * 0.9, height - 50, width, height - 100);
        ctx.lineTo(width, height);
        ctx.lineTo(0, height);
        ctx.fill();

        ctx.fillStyle = '#7986CB'; // Closer mountains
        ctx.beginPath();
        ctx.moveTo(0, height - 50);
        ctx.bezierCurveTo(width * 0.3, height - 200, width * 0.6, height - 50, width, height - 80);
        ctx.lineTo(width, height);
        ctx.lineTo(0, height);
        ctx.fill();

        // Clouds
        RenderUtils.drawCloud(ctx, 200, 100, 1.2);
        RenderUtils.drawCloud(ctx, 600, 150, 0.8);
        RenderUtils.drawCloud(ctx, 900, 80, 1.0);
    },

    drawCloud: (ctx, x, y, scale) => {
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(scale, scale);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.beginPath();
        ctx.arc(0, 0, 30, 0, Math.PI * 2);
        ctx.arc(40, -10, 35, 0, Math.PI * 2);
        ctx.arc(80, 0, 30, 0, Math.PI * 2);
        ctx.arc(40, 10, 30, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    },

    drawBird: (ctx, x, y, radius, type, angle) => {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(angle);

        // Common styles
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#000';

        if (type === 'red') {
            // Body Gradient
            const grad = ctx.createRadialGradient(-radius*0.2, -radius*0.2, radius*0.2, 0, 0, radius);
            grad.addColorStop(0, '#ff4d4d');
            grad.addColorStop(1, '#cc0000');
            ctx.fillStyle = grad;
            
            ctx.beginPath();
            ctx.arc(0, 0, radius, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            // Belly
            ctx.fillStyle = '#ffcccc';
            ctx.beginPath();
            ctx.arc(0, radius * 0.5, radius * 0.6, 0, Math.PI * 2);
            ctx.fill();

            // Eyes
            RenderUtils.drawEyes(ctx, radius, 0, -radius * 0.2);

            // Beak
            RenderUtils.drawBeak(ctx, radius, 0, radius * 0.1);

            // Eyebrows
            ctx.fillStyle = '#000';
            ctx.beginPath();
            ctx.moveTo(-radius * 0.7, -radius * 0.5);
            ctx.lineTo(-radius * 0.2, -radius * 0.4);
            ctx.lineTo(-radius * 0.7, -radius * 0.3);
            ctx.fill();
            
            ctx.beginPath();
            ctx.moveTo(radius * 0.7, -radius * 0.5);
            ctx.lineTo(radius * 0.2, -radius * 0.4);
            ctx.lineTo(radius * 0.7, -radius * 0.3);
            ctx.fill();
            
            // Tail
            ctx.fillStyle = '#000';
            ctx.beginPath();
            ctx.moveTo(-radius, 0);
            ctx.lineTo(-radius * 1.3, -radius * 0.2);
            ctx.lineTo(-radius * 1.3, radius * 0.2);
            ctx.fill();

        } else if (type === 'yellow') {
            // Chuck (Yellow Bird) - Triangle Body but more detailed
            
            // Body Gradient (Yellow to slightly darker yellow)
            const grad = ctx.createLinearGradient(0, -radius, 0, radius);
            grad.addColorStop(0, '#fff176'); // Light Yellow
            grad.addColorStop(1, '#fbc02d'); // Darker Yellow
            ctx.fillStyle = grad;

            // Draw rounded triangle
            ctx.beginPath();
            const topY = -radius * 1.2;
            const bottomY = radius * 0.8;
            const width = radius * 1.1;
            
            ctx.moveTo(0, topY);
            ctx.lineTo(width, bottomY);
            ctx.quadraticCurveTo(0, bottomY + radius*0.3, -width, bottomY);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            // Eyes
            RenderUtils.drawEyes(ctx, radius, 0, -radius * 0.1);
            
            // Beak (Longer and sharper)
            ctx.fillStyle = '#ff9800';
            ctx.beginPath();
            ctx.moveTo(-radius * 0.1, radius * 0.1);
            ctx.lineTo(radius * 0.1, radius * 0.1);
            ctx.lineTo(0, radius * 0.5);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            
            ctx.beginPath();
            ctx.moveTo(-radius * 0.1, radius * 0.1);
            ctx.lineTo(radius * 0.1, radius * 0.1);
            ctx.lineTo(0, 0);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

             // Eyebrows (Reddish brown, angled)
             ctx.fillStyle = '#8d6e63';
             ctx.beginPath();
             // Left
             ctx.moveTo(-radius * 0.1, -radius * 0.4);
             ctx.lineTo(-radius * 0.8, -radius * 0.5);
             ctx.lineTo(-radius * 0.8, -radius * 0.3);
             ctx.fill();
             
             // Right
             ctx.beginPath();
             ctx.moveTo(radius * 0.1, -radius * 0.4);
             ctx.lineTo(radius * 0.8, -radius * 0.5);
             ctx.lineTo(radius * 0.8, -radius * 0.3);
             ctx.fill();
             
             // Hair tuft
             ctx.fillStyle = '#000';
             ctx.beginPath();
             ctx.moveTo(0, topY);
             ctx.lineTo(-5, topY - 15);
             ctx.lineTo(0, topY - 5);
             ctx.lineTo(5, topY - 20);
             ctx.lineTo(0, topY);
             ctx.fill();

        } else if (type === 'black') {
            // Body
            const grad = ctx.createRadialGradient(-radius*0.2, -radius*0.2, radius*0.2, 0, 0, radius);
            grad.addColorStop(0, '#444');
            grad.addColorStop(1, '#111');
            ctx.fillStyle = grad;

            ctx.beginPath();
            ctx.arc(0, 0, radius, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            
            // Fuse
            ctx.beginPath();
            ctx.strokeStyle = '#888';
            ctx.lineWidth = 4;
            ctx.moveTo(0, -radius);
            ctx.quadraticCurveTo(radius * 0.2, -radius * 1.3, radius * 0.4, -radius * 1.2);
            ctx.stroke();
            
            // Fuse tip
            ctx.fillStyle = '#ffaa00';
            ctx.beginPath();
            ctx.arc(radius * 0.4, -radius * 1.2, 3, 0, Math.PI * 2);
            ctx.fill();

            // Eyes (angry)
            RenderUtils.drawEyes(ctx, radius, 0, -radius * 0.1);
            RenderUtils.drawBeak(ctx, radius, 0, radius * 0.2);
            
             // Eyebrows
             ctx.fillStyle = '#d63031'; // Reddish eyebrows for black bird
             ctx.beginPath();
             ctx.rect(-radius * 0.7, -radius * 0.5, radius * 0.6, radius * 0.15);
             ctx.rect(radius * 0.1, -radius * 0.5, radius * 0.6, radius * 0.15);
             ctx.fill();
             
             // Top spot
             ctx.fillStyle = '#666';
             ctx.beginPath();
             ctx.arc(0, -radius*0.8, 5, 0, Math.PI*2);
             ctx.fill();
        }

        ctx.restore();
    },

    drawEyes: (ctx, radius, offsetX, offsetY) => {
        const eyeSize = radius * 0.28;
        const pupilSize = eyeSize * 0.3;
        const eyeSep = radius * 0.25;

        // Left Eye
        ctx.fillStyle = '#fff';
        ctx.beginPath();
        ctx.arc(offsetX - eyeSep, offsetY, eyeSize, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#000';
        ctx.beginPath();
        ctx.arc(offsetX - eyeSep + eyeSize*0.2, offsetY, pupilSize, 0, Math.PI * 2);
        ctx.fill();

        // Right Eye
        ctx.fillStyle = '#fff';
        ctx.beginPath();
        ctx.arc(offsetX + eyeSep, offsetY, eyeSize, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#000';
        ctx.beginPath();
        ctx.arc(offsetX + eyeSep - eyeSize*0.2, offsetY, pupilSize, 0, Math.PI * 2);
        ctx.fill();
    },

    drawBeak: (ctx, radius, offsetX, offsetY) => {
        ctx.fillStyle = '#ffa500';
        ctx.beginPath();
        ctx.moveTo(offsetX - radius * 0.15, offsetY);
        ctx.lineTo(offsetX + radius * 0.15, offsetY);
        ctx.lineTo(offsetX, offsetY + radius * 0.25);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        
        // Top part
        ctx.beginPath();
        ctx.moveTo(offsetX - radius * 0.15, offsetY);
        ctx.lineTo(offsetX + radius * 0.15, offsetY);
        ctx.lineTo(offsetX, offsetY - radius * 0.15);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
    },

    drawPig: (ctx, x, y, radius, angle) => {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(angle);

        ctx.lineWidth = 2;
        ctx.strokeStyle = '#002200';

        // Fix aspect ratio distortion by ensuring scale is 1:1 or logic handles it
        // The previous issue might have been subtle elliptical drawing or context scaling elsewhere
        // But here we enforce circle
        
        // Body Gradient
        const grad = ctx.createRadialGradient(-radius*0.3, -radius*0.3, radius*0.2, 0, 0, radius);
        grad.addColorStop(0, '#98e698');
        grad.addColorStop(1, '#4caf50');
        ctx.fillStyle = grad;
        
        ctx.beginPath();
        ctx.arc(0, 0, radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Ears
        ctx.beginPath();
        ctx.arc(-radius * 0.5, -radius * 0.7, radius * 0.25, 0, Math.PI * 2);
        ctx.arc(radius * 0.5, -radius * 0.7, radius * 0.25, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        
        // Inner Ear
        ctx.fillStyle = '#000';
        ctx.beginPath();
        ctx.arc(-radius * 0.5, -radius * 0.7, radius * 0.1, 0, Math.PI * 2);
        ctx.arc(radius * 0.5, -radius * 0.7, radius * 0.1, 0, Math.PI * 2);
        ctx.fill();

        // Snout (Elliptical but controlled)
        ctx.fillStyle = '#8bc34a';
        ctx.beginPath();
        ctx.ellipse(0, radius * 0.1, radius * 0.35, radius * 0.25, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Nostrils
        ctx.fillStyle = '#1b5e20';
        ctx.beginPath();
        ctx.arc(-radius * 0.15, radius * 0.1, radius * 0.08, 0, Math.PI * 2);
        ctx.arc(radius * 0.15, radius * 0.1, radius * 0.08, 0, Math.PI * 2);
        ctx.fill();

        // Eyes
        const eyeSize = radius * 0.22; // Slightly larger
        ctx.fillStyle = '#fff';
        ctx.beginPath();
        ctx.arc(-radius * 0.4, -radius * 0.25, eyeSize, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        
        ctx.beginPath();
        ctx.arc(radius * 0.4, -radius * 0.25, eyeSize, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#000';
        ctx.beginPath();
        ctx.arc(-radius * 0.4, -radius * 0.25, eyeSize * 0.3, 0, Math.PI * 2);
        ctx.arc(radius * 0.4, -radius * 0.25, eyeSize * 0.3, 0, Math.PI * 2);
        ctx.fill();
        
        // Eyebrows (Goofy)
        ctx.beginPath();
        ctx.moveTo(-radius * 0.6, -radius * 0.6);
        ctx.quadraticCurveTo(-radius * 0.4, -radius * 0.7, -radius * 0.2, -radius * 0.6);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(radius * 0.2, -radius * 0.6);
        ctx.quadraticCurveTo(radius * 0.4, -radius * 0.7, radius * 0.6, -radius * 0.6);
        ctx.stroke();

        ctx.restore();
    },

    drawBlock: (ctx, x, y, width, height, angle, type) => {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(angle);

        ctx.lineWidth = 2;
        ctx.strokeStyle = '#000';
        
        if (type === 'wood') {
            ctx.fillStyle = '#d2691e';
            ctx.fillRect(-width/2, -height/2, width, height);
            
            // Texture
            ctx.strokeStyle = '#8b4513';
            ctx.beginPath();
            ctx.moveTo(-width/2, -height/2 + 5);
            ctx.lineTo(width/2, -height/2 + 5);
            ctx.stroke();
            
            ctx.beginPath();
            ctx.moveTo(-width/2 + 10, -height/2);
            ctx.lineTo(-width/2 + 10, height/2);
            ctx.stroke();
            
            // Knot
            ctx.beginPath();
            ctx.ellipse(0, 0, 5, 2, 0, 0, Math.PI*2);
            ctx.stroke();
            
            ctx.strokeRect(-width/2, -height/2, width, height);

        } else if (type === 'stone') {
            ctx.fillStyle = '#b0bec5';
            ctx.fillRect(-width/2, -height/2, width, height);
            
            // Cracks
            ctx.strokeStyle = '#78909c';
            ctx.beginPath();
            ctx.moveTo(-width/4, -height/4);
            ctx.lineTo(0, 0);
            ctx.lineTo(width/4, -height/4);
            ctx.stroke();
            
            ctx.strokeRect(-width/2, -height/2, width, height);

        } else if (type === 'glass') {
            ctx.fillStyle = 'rgba(129, 212, 250, 0.6)';
            ctx.fillRect(-width/2, -height/2, width, height);
            
            // Highlights
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.8)';
            ctx.beginPath();
            ctx.moveTo(-width/2, -height/2);
            ctx.lineTo(width/2, height/2);
            ctx.stroke();
            
            ctx.strokeRect(-width/2, -height/2, width, height);
        }

        ctx.restore();
    }
};