/* Estrellas */
const space = document.getElementById('space');
const numStars = 80;

for (let i = 0; i < numStars; i++) {
    const star = document.createElement('div');
    star.className = 'star';

    const size = Math.random() * 2 + 1;
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.setProperty('--duration', `${Math.random() * 3 + 2}s`);

    space.appendChild(star);
}

/* Control inicio */
const introScreen = document.getElementById('intro-screen');
const carta = document.getElementById('carta');
const audio = document.getElementById('bg-music');
let iniciado = false;

function empezarExperiencia() {
    if (iniciado) return;
    iniciado = true;

    audio.volume = 0.5;
    audio.play().catch(() => {});

    introScreen.style.opacity = '0';

    setTimeout(() => {
        introScreen.style.display = 'none';
        carta.classList.add('visible');
        setTimeout(iniciarEscritura, 1200);
    }, 1000);
}

/* Escritura */
const elementoTexto = document.getElementById('texto');
const elementoFirma = document.getElementById('firma-el');
const cursor = document.querySelector('.cursor');

const esperar = ms => new Promise(r => setTimeout(r, ms));

async function escribir(frase) {
    for (let c of frase) {
        elementoTexto.innerHTML += c;

        let v = Math.random() * 30 + 40;
        if (c === ' ') v += 20;
        if (c === ',') v += 200;
        if (c === '.' || c === '\n') v += 500;

        await esperar(v);
    }
}

async function iniciarEscritura() {
    await escribir("Mia, que este año nuevo sea un borrón y cuenta nueva. ");
    await esperar(600);

    await escribir("Quédate con lo que aprendiste de los momentos duros y suelta todo lo que te dolió o te estresó este 2025.\n\n");
    await esperar(800);

    await escribir("Eres una estrella que algún día brillará con las demás. ");
    await esperar(600);

    await escribir("Aunque este paso que vas a dar parezca pequeño, es el comienzo de tu independencia y el cimiento para ese futuro que sueñas.\n\n");
    await esperar(1000);

    await escribir("No te rindas. Este año es para recuperar tu confianza y demostrarte a ti misma de qué estás hecha.");

    await esperar(2000);
    cursor.style.display = 'none';
    elementoFirma.classList.add('visible');

    setTimeout(() => {
        document.body.style.opacity = '0';
        setTimeout(() => {
            window.location.href = "index3.html";
        }, 2000);
    }, 6000);
}
