// ==================== 1. MENÚ HAMBURGUESA ====================
const menuBtn = document.getElementById('menuBtn');
const menu = document.getElementById('menu');

menuBtn.addEventListener('click', () => {
    menu.classList.toggle('active');
    menuBtn.textContent = menu.classList.contains('active') ? '✕' : '☰';
});

document.querySelectorAll('.menu a').forEach(link => {
    link.addEventListener('click', () => {
        menu.classList.remove('active');
        menuBtn.textContent = '☰';
    });
});

// ==================== 2. CARRUSEL ====================
let idx = 0;
const track = document.getElementById('track');
const slides = document.querySelectorAll('.carrusel-slide');
const prev = document.getElementById('prev');
const next = document.getElementById('next');
const dotsDiv = document.getElementById('dots');

function updateCarousel() {
    track.style.transform = `translateX(-${idx * 100}%)`;
    document.querySelectorAll('.dot').forEach((dot, i) => {
        dot.classList.toggle('active', i === idx);
    });
}

function createDots() {
    dotsDiv.innerHTML = '';
    slides.forEach((_, i) => {
        const dot = document.createElement('div');
        dot.className = 'dot' + (i === 0 ? ' active' : '');
        dot.onclick = () => {
            idx = i;
            updateCarousel();
        };
        dotsDiv.appendChild(dot);
    });
}

if (slides.length) {
    createDots();
    prev.onclick = () => {
        idx = (idx - 1 + slides.length) % slides.length;
        updateCarousel();
    };
    next.onclick = () => {
        idx = (idx + 1) % slides.length;
        updateCarousel();
    };
    window.addEventListener('resize', updateCarousel);
}

// ==================== 3. CONTADOR DE VISITAS ====================
let visits = localStorage.getItem('visitas') || 0;
visits = Number(visits) + 1;
localStorage.setItem('visitas', visits);
document.getElementById('contador').innerHTML = `👁️ ${visits} visitas`;

// ==================== 4. VALIDACIÓN DE FORMULARIO ====================
document.getElementById('form').onsubmit = (e) => {
    e.preventDefault();
    const nombre = document.getElementById('nombre').value.trim();
    const email = document.getElementById('email').value.trim();
    const msg = document.getElementById('msg');
    
    if (!nombre || !email) {
        msg.innerHTML = '❌ Completa todos los campos';
        msg.className = 'error';
    } else if (!email.includes('@') || !email.includes('.')) {
        msg.innerHTML = '❌ Ingresa un email válido';
        msg.className = 'error';
    } else {
        msg.innerHTML = `✅ ¡Gracias ${nombre}! Te has suscrito correctamente`;
        msg.className = 'success';
        document.getElementById('form').reset();
    }
    
    setTimeout(() => {
        msg.innerHTML = '';
        msg.className = '';
    }, 3000);
};

// ==================== 5. MODO CLARO / OSCURO ====================
// Crear botón de tema
const nav = document.querySelector('.nav');
const themeBtn = document.createElement('button');
themeBtn.innerHTML = '🌙';
themeBtn.classList.add('theme-btn');
nav.appendChild(themeBtn);

// Cargar tema guardado
const savedTheme = localStorage.getItem('tema') || 'claro';
if (savedTheme === 'oscuro') {
    document.body.classList.add('dark-mode');
    themeBtn.innerHTML = '☀️';
}

// Cambiar tema
themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    themeBtn.innerHTML = isDark ? '☀️' : '🌙';
    localStorage.setItem('tema', isDark ? 'oscuro' : 'claro');
});