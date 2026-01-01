/* =============================
   CONFIGURACIÓN MAESTRA
============================= */
const TIMELINE = {
    heartDuration: 10000,
    transitionTime: 2000,
};

const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

let width, height, dpr;
let currentScene = 'heart';

let particles = [];
let fireworks = [];
let mouse = { x: -1000, y: -1000 };

let heartTextOpacity = 0;
let isAssembling = false;

/* =============================
   RESIZE
============================= */
function resize() {
    dpr = window.devicePixelRatio || 1;
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    width = window.innerWidth;
    height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

/* =============================
   ESCENA 1 – CORAZÓN
============================= */
const HEART_CONFIG = {
    count: 3500,
    text: "TE QUIERO MY FRIEND",
    color: { r: 255, g: 0, b: 64 }
};

class HeartParticle {
    constructor() {
        this.init(true);
    }

    init(first = false) {
        this.x = Math.random() * width;
        this.y = first ? -Math.random() * height : -50;
        this.z = (Math.random() - 0.5) * 150;
        this.vx = 0;
        this.vy = Math.random() * 2 + 1;
        this.vz = 0;
        this.theta = Math.random() * Math.PI * 2;
        this.fill = Math.pow(Math.random(), 0.7);
        this.zBase = (Math.random() - 0.5) * 40;
    }

    update(pulse, cx, cy) {
        let t = this.theta;
        let hx = 16 * Math.pow(Math.sin(t), 3);
        let hy = -(13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t));

        hx *= this.fill;
        hy *= this.fill;

        const scale = (Math.min(width, height) / 75) * pulse;
        let tx = cx + hx * scale;
        let ty = cy + hy * scale;
        let tz = this.zBase * pulse;

        if (isAssembling) {
            const ease = 0.05;
            this.vx += (tx - this.x) * ease;
            this.vy += (ty - this.y) * ease;
            this.vz += (tz - this.z) * ease;
            this.vx *= 0.9;
            this.vy *= 0.9;
            this.vz *= 0.9;
            this.x += this.vx;
            this.y += this.vy;
            this.z += this.vz;
        } else {
            this.y += this.vy;
            if (this.y > height) this.y = -50;
        }

        let dx = mouse.x - this.x;
        let dy = mouse.y - this.y;
        if (dx*dx + dy*dy < 5000) {
            this.vx -= dx * 0.03;
            this.vy -= dy * 0.03;
        }
    }

    draw() {
        let p = 300 / (300 + this.z + 100);
        let cx = width / 2;
        let cy = height / 2.5;
        let px = (this.x - cx) * p + cx;
        let py = (this.y - cy) * p + cy;

        ctx.fillStyle = `rgba(${HEART_CONFIG.color.r},${HEART_CONFIG.color.g},${HEART_CONFIG.color.b},${isAssembling ? p : 0.4})`;
        ctx.fillRect(px, py, 1.5 * p, 1.5 * p);
    }
}

/* =============================
   FUEGOS ARTIFICIALES
============================= */
const GOLD_COLORS = ['#FFD700', '#F7E7CE', '#DAA520', '#FFFFFF', '#FF4500'];

class Firework {
    constructor(x, y) {
        this.x = x;
        this.y = height;
        this.speed = { x: (Math.random()-0.5)*2, y: -Math.random()*4 - 8 };
        this.color = GOLD_COLORS[Math.floor(Math.random() * GOLD_COLORS.length)];
        this.alive = true;
    }

    update() {
        this.y += this.speed.y;
        this.x += this.speed.x;
        this.speed.y += 0.15;
        if (this.speed.y >= 0) {
            this.explode();
            this.alive = false;
        }
    }

    draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
        ctx.fill();
    }

    explode() {
        for (let i = 0; i < 80; i++) {
            particles.push(new Spark(this.x, this.y, this.color));
        }
    }
}

class Spark {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        const a = Math.random() * Math.PI * 2;
        const s = Math.random() * 5;
        this.vx = Math.cos(a) * s;
        this.vy = Math.sin(a) * s;
        this.alpha = 1;
        this.color = color;
    }

    update() {
        this.vx *= 0.95;
        this.vy = this.vy * 0.95 + 0.1;
        this.x += this.vx;
        this.y += this.vy;
        this.alpha -= 0.015;
    }

    draw() {
        ctx.globalAlpha = this.alpha;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, 1.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
    }
}

/* =============================
   CONTROLADOR GENERAL
============================= */
function initHeart() {
    particles = [];
    for (let i = 0; i < HEART_CONFIG.count; i++) {
        particles.push(new HeartParticle());
    }
    setTimeout(() => isAssembling = true, 1500);
}

function drawHeartText() {
    if (!isAssembling) return;
    if (heartTextOpacity < 1) heartTextOpacity += 0.01;

    ctx.save();
    ctx.globalAlpha = heartTextOpacity;
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ff2060';
    ctx.shadowColor = '#ff2060';
    ctx.shadowBlur = 15;
    ctx.font = `300 ${Math.max(20, width * 0.05)}px "Segoe UI", sans-serif`;
    ctx.fillText(HEART_CONFIG.text, width / 2, height * 0.85);
    ctx.restore();
}

function animate() {
    ctx.fillStyle = currentScene === 'heart'
        ? 'rgba(8,0,5,0.2)'
        : 'rgba(0,0,0,0.15)';
    ctx.fillRect(0, 0, width, height);

    if (currentScene === 'heart') {
        let t = Date.now() * 0.001;
        let pulse = 1 + Math.pow(Math.sin(t * 3), 10) * 0.15;

        particles.forEach(p => {
            p.update(pulse, width/2, height/2.5);
            p.draw();
        });

        drawHeartText();
    } else {
        if (Math.random() < 0.05) {
            fireworks.push(new Firework(Math.random() * width, height * 0.3));
        }

        fireworks.forEach((fw, i) => {
            fw.update();
            fw.draw();
            if (!fw.alive) fireworks.splice(i, 1);
        });

        for (let i = particles.length - 1; i >= 0; i--) {
            particles[i].update();
            particles[i].draw();
            if (particles[i].alpha <= 0) particles.splice(i, 1);
        }
    }

    requestAnimationFrame(animate);
}

function startPresentation() {
    initHeart();
    animate();

    setTimeout(() => {
        isAssembling = false;
        setTimeout(() => {
            currentScene = 'fireworks';
            particles = [];
            document.getElementById('new-year-msg').style.opacity = 1;
            fireworks.push(new Firework(width / 2, height * 0.3));
        }, 1500);
    }, TIMELINE.heartDuration);
}

/* =============================
   EVENTOS
============================= */
window.addEventListener('mousemove', e => mouse = { x: e.clientX, y: e.clientY });
window.addEventListener('touchmove', e => mouse = { x: e.touches[0].clientX, y: e.touches[0].clientY }, { passive: true });
window.addEventListener('click', e => {
    if (currentScene === 'fireworks') fireworks.push(new Firework(e.clientX, e.clientY));
});

/* INICIO */
startPresentation();
