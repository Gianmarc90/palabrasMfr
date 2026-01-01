const canvas = document.getElementById('cosmos');
const ctx = canvas.getContext('2d');

let width, height;
let particles = [];
const particleCount = 400;
let mouse = { x: null, y: null };

function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

window.addEventListener('mousemove', e => {
    mouse.x = e.x;
    mouse.y = e.y;
});

window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
});

class Particle {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.size = Math.random() * 2 + 0.5;
        this.baseColor = Math.random() > 0.9 ? '#fff' : '#45a29e';
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;

        if (mouse.x !== null) {
            const dx = mouse.x - this.x;
            const dy = mouse.y - this.y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < 150) {
                const force = (150 - dist) / 150;
                this.x -= (dx / dist) * force * 2;
                this.y -= (dy / dist) * force * 2;
            }
        }

        const cx = width / 2;
        const cy = height / 2;
        const distCenter = Math.hypot(cx - this.x, cy - this.y);

        if (distCenter > 150) {
            this.x += (cx - this.x) * 0.002;
            this.y += (cy - this.y) * 0.002;
        }

        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);

        let color = this.baseColor;
        if (mouse.x !== null) {
            const d = Math.hypot(mouse.x - this.x, mouse.y - this.y);
            if (d < 100) color = '#fff';
        }

        ctx.fillStyle = color;
        ctx.fill();
    }
}

for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
}

function animate() {
    ctx.fillStyle = 'rgba(11, 12, 16, 0.2)';
    ctx.fillRect(0, 0, width, height);

    particles.forEach(p => {
        p.update();
        p.draw();
    });

    if (mouse.x !== null) {
        ctx.strokeStyle = 'rgba(102, 252, 241, 0.15)';
        ctx.lineWidth = 0.5;

        particles.forEach(p => {
            const d = Math.hypot(mouse.x - p.x, mouse.y - p.y);
            if (d < 150) {
                ctx.beginPath();
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(mouse.x, mouse.y);
                ctx.stroke();
            }
        });
    }

    requestAnimationFrame(animate);
}
animate();

/* ⏳ CONTADOR */
const targetDate = new Date(2026, 0, 1, 0, 0, 0).getTime();
const mainTimer = document.getElementById('main-timer');
const daysLeft = document.getElementById('days-left');
const msLeft = document.getElementById('ms-left');

const interval = setInterval(() => {
    const now = Date.now();
    const distance = targetDate - now;

    if (distance > 0) {
        const d = Math.floor(distance / (1000 * 60 * 60 * 24));
        const h = Math.floor((distance / (1000 * 60 * 60)) % 24);
        const m = Math.floor((distance / (1000 * 60)) % 60);
        const s = Math.floor((distance / 1000) % 60);
        const ms = Math.floor((distance % 1000) / 10);

        mainTimer.textContent =
            `${h.toString().padStart(2,'0')}:${m.toString().padStart(2,'0')}:${s.toString().padStart(2,'0')}`;

        daysLeft.textContent = d;
        msLeft.textContent = ms.toString().padStart(2,'0');
    } else {
        clearInterval(interval);
        goNext();
    }
}, 30);

function goNext() {
    mainTimer.textContent = "00:00:00";
    const orbit = document.querySelector('.orbit-circle');
    orbit.style.animationDuration = "0.5s";
    orbit.style.borderColor = "#fff";
    orbit.style.boxShadow = "0 0 100px white";

    setTimeout(() => {
        window.location.href = "carta1.html";
    }, 1500);
}
