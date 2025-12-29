export const drawScene = (ctx, width, height, time, props, isGifExport = false) => {
    const {
        text,
        fontFamily = "'Dancing Script', cursive",
        fontSize = 60,
        textColor = '#8B5A5F',
        textAlign = 'center',
        lineHeight = 1.2,
        animationType = 'none',
        animationConfig = { speed: 5 },
        backgroundColor = '#FFFBF5',
        paths = [],
        images = [],
        textPosition = { x: width / 2, y: height / 2 }
    } = props;

    // 1. Clear Canvas (Transparent "Tabletop")
    ctx.clearRect(0, 0, width, height);

    // Geometry
    const margin = 50;
    const paperW = width - (margin * 2);
    const paperH = height - (margin * 2);
    const paperX = margin;
    const paperY = margin;

    // 2. Draw Paper Background & Shadow
    ctx.save();
    if (!isGifExport) {
        ctx.shadowColor = 'rgba(0,0,0,0.15)';
        ctx.shadowBlur = 25;
        ctx.shadowOffsetY = 10;
    }

    if (backgroundColor && backgroundColor !== 'transparent') {
        ctx.fillStyle = backgroundColor;
        ctx.fillRect(paperX, paperY, paperW, paperH);
    }
    ctx.restore();

    // 3. START CLIPPING (Content that must stay on paper)
    ctx.save();
    ctx.beginPath();
    ctx.rect(paperX, paperY, paperW, paperH);
    ctx.clip();

    // 4. User Drawings (Paths)
    if (paths.length > 0) {
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        paths.forEach(path => {
            if (path.points.length < 2) return;
            ctx.beginPath();
            ctx.strokeStyle = path.tool === 'eraser' ? backgroundColor : path.color;
            ctx.lineWidth = path.size;
            ctx.moveTo(path.points[0].x, path.points[0].y);
            for (let i = 1; i < path.points.length; i++) {
                ctx.lineTo(path.points[i].x, path.points[i].y);
            }
            ctx.stroke();
        });
    }

    // 5. Text (Content)
    ctx.font = `${fontSize}px ${fontFamily.split(',')[0]}`;
    ctx.fillStyle = textColor;
    ctx.textAlign = textAlign;
    ctx.textBaseline = 'middle';

    const lines = text.split('\n');
    const lineHeightPx = fontSize * lineHeight;
    const totalHeight = lines.length * lineHeightPx;

    // Position text logic
    const startY = textPosition.y - (totalHeight / 2) + (lineHeightPx / 2);
    let x = textPosition.x;

    // Animation Logic
    const speed = (animationConfig.speed || 5) / 5;
    const elapsed = time / 1000;

    lines.forEach((line, i) => {
        let lineY = startY + (i * lineHeightPx);
        let lineAlpha = 1;
        let lineOffsetX = 0;
        let lineOffsetY = 0;

        ctx.save();
        if (animationType === 'fadeIn') {
            lineAlpha = Math.min(1, Math.max(0, elapsed * speed));
        } else if (animationType === 'heartbeat') {
            const scale = 1 + Math.sin(elapsed * speed * 3) * 0.05;
            ctx.translate(x, lineY);
            ctx.scale(scale, scale);
            ctx.translate(-x, -lineY);
        } else if (animationType === 'floating') {
            lineOffsetY = Math.sin(elapsed * speed * 2 + i) * 10;
        } else if (animationType === 'typewriter') {
            const totalChars = line.length;
            const charsToShow = Math.floor(elapsed * speed * 15);
            const lineDelay = i * 10;
            const visibleChars = Math.max(0, Math.min(totalChars, charsToShow - lineDelay));
            if (visibleChars < totalChars) {
                const subLine = line.substring(0, visibleChars);
                if (visibleChars > 0) ctx.fillText(subLine, x + lineOffsetX, lineY + lineOffsetY);
                ctx.restore();
                return;
            }
        } else if (animationType === 'glow') {
            ctx.shadowColor = textColor;
            ctx.shadowBlur = 10 + Math.sin(elapsed * speed * 4) * 5;
        }

        ctx.globalAlpha = lineAlpha;
        ctx.fillText(line, x + lineOffsetX, lineY + lineOffsetY);
        ctx.restore();
    });

    // 6. END CLIPPING
    ctx.restore();

    // 7. Decoration/Images (Top Layer, Unclipped)
    if (images && images.length > 0) {
        images.forEach(img => {
            if (img.imgObj) {
                ctx.save();
                // Translate
                const cx = img.x + img.width / 2;
                const cy = img.y + img.height / 2;
                ctx.translate(cx, cy);
                ctx.rotate((img.rotation || 0) * Math.PI / 180);

                // Shadow for Decor (Conditional)
                if (!isGifExport) {
                    ctx.shadowColor = 'rgba(0,0,0,0.2)';
                    ctx.shadowBlur = 5;
                    ctx.shadowOffsetY = 2;
                }

                ctx.drawImage(img.imgObj, -img.width / 2, -img.height / 2, img.width, img.height);
                ctx.restore();
            }
        });
    }
};
