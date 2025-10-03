const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const messageDiv = document.getElementById('message');

// Configurar canvas
function resizeCanvas() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// Crear corazones flotantes
const heartsContainer = document.getElementById('heartsContainer');
for (let i = 0; i < 15; i++) {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.innerHTML = '🎀';
    heart.style.left = Math.random() * 100 + '%';
    heart.style.top = Math.random() * 100 + '%';
    heart.style.animationDelay = Math.random() * 6 + 's';
    heartsContainer.appendChild(heart);
}

// Game state
const game = {
    player: {
        x: 50,
        y: canvas.height - 100,
        size: 35,
        speed: 3,
        hasCrown: false
    },
    crown: {
        x: canvas.width / 2,
        y: 100,
        size: 25,
        collected: false,
        rotation: 0
    },
    princess: {
        x: canvas.width - 150,
        y: canvas.height / 2,
        size: 90,
        crownDelivered: false
    },
    crownAnimation: {
        active: false,
        progress: 0,
        startX: 0,
        startY: 0
    },
    keys: {},
    gameComplete: false
};

// Controles de teclado
document.addEventListener('keydown', (e) => {
    game.keys[e.key] = true;
});

document.addEventListener('keyup', (e) => {
    game.keys[e.key] = false;
});

// Controles táctiles
function setupTouchControls() {
    const buttons = {
        upBtn: 'ArrowUp',
        downBtn: 'ArrowDown',
        leftBtn: 'ArrowLeft',
        rightBtn: 'ArrowRight'
    };

    Object.keys(buttons).forEach(btnId => {
        const btn = document.getElementById(btnId);
        
        btn.addEventListener('touchstart', (e) => {
            e.preventDefault();
            game.keys[buttons[btnId]] = true;
        });

        btn.addEventListener('touchend', (e) => {
            e.preventDefault();
            game.keys[buttons[btnId]] = false;
        });

        btn.addEventListener('mousedown', () => {
            game.keys[buttons[btnId]] = true;
        });

        btn.addEventListener('mouseup', () => {
            game.keys[buttons[btnId]] = false;
        });
    });
}
setupTouchControls();

function createSparkles(x, y) {
    for (let i = 0; i < 12; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.style.left = x + 'px';
        sparkle.style.top = y + 'px';
        
        const angle = (Math.PI * 2 * i) / 12;
        const distance = 60;
        sparkle.style.setProperty('--tx', Math.cos(angle) * distance + 'px');
        sparkle.style.setProperty('--ty', Math.sin(angle) * distance + 'px');
        
        canvas.parentElement.appendChild(sparkle);
        setTimeout(() => sparkle.remove(), 1000);
    }
}

// Dibujar Dear Daniel (Baron/Novio de Hello Kitty)
function drawPlayer() {
    const p = game.player;
    
    // Sombra
    ctx.fillStyle = 'rgba(0,0,0,0.2)';
    ctx.beginPath();
    ctx.ellipse(p.x, p.y + p.size + 5, p.size * 0.8, p.size * 0.3, 0, 0, Math.PI * 2);
    ctx.fill();

    // Cuerpo (overol azul)
    ctx.fillStyle = '#4169e1';
    ctx.beginPath();
    ctx.ellipse(p.x, p.y + 10, p.size * 0.8, p.size * 0.9, 0, 0, Math.PI * 2);
    ctx.fill();

    // Brazos
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(p.x - p.size * 0.7, p.y + 5, p.size * 0.3, p.size * 0.6, -0.3, 0, Math.PI * 2);
    ctx.ellipse(p.x + p.size * 0.7, p.y + 5, p.size * 0.3, p.size * 0.6, 0.3, 0, Math.PI * 2);
    ctx.fill();

    // Cabeza blanca
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(p.x, p.y - 10, p.size, 0, Math.PI * 2);
    ctx.fill();

    // Orejas
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(p.x - p.size * 0.7, p.y - p.size * 1.2, p.size * 0.35, p.size * 0.5, -0.3, 0, Math.PI * 2);
    ctx.ellipse(p.x + p.size * 0.7, p.y - p.size * 1.2, p.size * 0.35, p.size * 0.5, 0.3, 0, Math.PI * 2);
    ctx.fill();

    // Interior orejas rosa
    ctx.fillStyle = '#ffb6d9';
    ctx.beginPath();
    ctx.ellipse(p.x - p.size * 0.7, p.y - p.size * 1.2, p.size * 0.2, p.size * 0.3, -0.3, 0, Math.PI * 2);
    ctx.ellipse(p.x + p.size * 0.7, p.y - p.size * 1.2, p.size * 0.2, p.size * 0.3, 0.3, 0, Math.PI * 2);
    ctx.fill();

    // Ojos (dos puntos negros)
    ctx.fillStyle = '#000000';
    ctx.beginPath();
    ctx.arc(p.x - p.size * 0.35, p.y - 10, p.size * 0.15, 0, Math.PI * 2);
    ctx.arc(p.x + p.size * 0.35, p.y - 10, p.size * 0.15, 0, Math.PI * 2);
    ctx.fill();

    // Nariz amarilla triangular
    ctx.fillStyle = '#ffd700';
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
    ctx.lineTo(p.x - 5, p.y + 8);
    ctx.lineTo(p.x + 5, p.y + 8);
    ctx.closePath();
    ctx.fill();

    // Bigotes
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 2;
    ctx.beginPath();
    // Izquierda
    ctx.moveTo(p.x - p.size * 0.8, p.y);
    ctx.lineTo(p.x - p.size * 0.3, p.y);
    ctx.moveTo(p.x - p.size * 0.8, p.y + 6);
    ctx.lineTo(p.x - p.size * 0.3, p.y + 6);
    // Derecha
    ctx.moveTo(p.x + p.size * 0.3, p.y);
    ctx.lineTo(p.x + p.size * 0.8, p.y);
    ctx.moveTo(p.x + p.size * 0.3, p.y + 6);
    ctx.lineTo(p.x + p.size * 0.8, p.y + 6);
    ctx.stroke();

    // Pelo/mechón azul
    ctx.fillStyle = '#4169e1';
    ctx.beginPath();
    ctx.ellipse(p.x, p.y - p.size * 1.1, p.size * 0.4, p.size * 0.3, 0, 0, Math.PI * 2);
    ctx.fill();
}

function drawCrown() {
    if (game.crown.collected && !game.crownAnimation.active) return;

    const c = game.crown;
    ctx.save();
    ctx.translate(c.x, c.y);
    ctx.rotate(c.rotation);

    // Corona brillante
    ctx.fillStyle = '#ffd700';
    ctx.strokeStyle = '#ff8c00';
    ctx.lineWidth = 2;

    ctx.beginPath();
    ctx.moveTo(0, 5);
    ctx.lineTo(-15, -5);
    ctx.lineTo(-10, -15);
    ctx.lineTo(-5, -5);
    ctx.lineTo(0, -20);
    ctx.lineTo(5, -5);
    ctx.lineTo(10, -15);
    ctx.lineTo(15, -5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Gemas rosas
    const gems = [
        {x: -10, y: -10, color: '#ff69b4'},
        {x: 0, y: -15, color: '#ff1493'},
        {x: 10, y: -10, color: '#ff69b4'}
    ];

    gems.forEach(gem => {
        ctx.fillStyle = gem.color;
        ctx.beginPath();
        ctx.arc(gem.x, gem.y, 3, 0, Math.PI * 2);
        ctx.fill();
    });

    ctx.restore();

    if (!game.crown.collected) {
        c.rotation += 0.05;
    }
}

// Dibujar Hello Kitty (Princesa)
function drawPrincess() {
    const pr = game.princess;
    
    // Sombra
    ctx.fillStyle = 'rgba(0,0,0,0.2)';
    ctx.beginPath();
    ctx.ellipse(pr.x, pr.y + pr.size + 5, pr.size * 0.9, pr.size * 0.3, 0, 0, Math.PI * 2);
    ctx.fill();

    // Vestido rosa
    ctx.fillStyle = '#ff69b4';
    ctx.beginPath();
    ctx.moveTo(pr.x, pr.y);
    ctx.lineTo(pr.x - pr.size, pr.y + pr.size + 10);
    ctx.lineTo(pr.x + pr.size, pr.y + pr.size + 10);
    ctx.closePath();
    ctx.fill();

    // Detalles del vestido
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(pr.x, pr.y + 20, 8, 0, Math.PI * 2);
    ctx.arc(pr.x - 15, pr.y + 40, 6, 0, Math.PI * 2);
    ctx.arc(pr.x + 15, pr.y + 40, 6, 0, Math.PI * 2);
    ctx.fill();

    // Cuerpo blanco
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(pr.x, pr.y, pr.size * 0.6, pr.size * 0.8, 0, 0, Math.PI * 2);
    ctx.fill();

    // Brazos
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(pr.x - pr.size * 0.8, pr.y, pr.size * 0.35, pr.size * 0.7, -0.3, 0, Math.PI * 2);
    ctx.ellipse(pr.x + pr.size * 0.8, pr.y, pr.size * 0.35, pr.size * 0.7, 0.3, 0, Math.PI * 2);
    ctx.fill();

    // Cabeza blanca (más grande)
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(pr.x, pr.y - pr.size * 0.5, pr.size * 0.8, 0, Math.PI * 2);
    ctx.fill();

    // Orejas grandes
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(pr.x - pr.size * 0.6, pr.y - pr.size * 1.1, pr.size * 0.4, pr.size * 0.6, -0.3, 0, Math.PI * 2);
    ctx.ellipse(pr.x + pr.size * 0.6, pr.y - pr.size * 1.1, pr.size * 0.4, pr.size * 0.6, 0.3, 0, Math.PI * 2);
    ctx.fill();

    // Interior orejas rosa
    ctx.fillStyle = '#ffb6d9';
    ctx.beginPath();
    ctx.ellipse(pr.x - pr.size * 0.6, pr.y - pr.size * 1.1, pr.size * 0.25, pr.size * 0.4, -0.3, 0, Math.PI * 2);
    ctx.ellipse(pr.x + pr.size * 0.6, pr.y - pr.size * 1.1, pr.size * 0.25, pr.size * 0.4, 0.3, 0, Math.PI * 2);
    ctx.fill();

    // Ojos (dos puntos negros)
    ctx.fillStyle = '#000000';
    ctx.beginPath();
    ctx.arc(pr.x - pr.size * 0.3, pr.y - pr.size * 0.5, pr.size * 0.15, 0, Math.PI * 2);
    ctx.arc(pr.x + pr.size * 0.3, pr.y - pr.size * 0.5, pr.size * 0.15, 0, Math.PI * 2);
    ctx.fill();

    // Nariz amarilla
    ctx.fillStyle = '#ffd700';
    ctx.beginPath();
    ctx.arc(pr.x, pr.y - pr.size * 0.35, pr.size * 0.12, 0, Math.PI * 2);
    ctx.fill();

    // Bigotes
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    // Izquierda
    ctx.moveTo(pr.x - pr.size * 0.7, pr.y - pr.size * 0.35);
    ctx.lineTo(pr.x - pr.size * 0.2, pr.y - pr.size * 0.35);
    ctx.moveTo(pr.x - pr.size * 0.7, pr.y - pr.size * 0.25);
    ctx.lineTo(pr.x - pr.size * 0.2, pr.y - pr.size * 0.25);
    // Derecha
    ctx.moveTo(pr.x + pr.size * 0.2, pr.y - pr.size * 0.35);
    ctx.lineTo(pr.x + pr.size * 0.7, pr.y - pr.size * 0.35);
    ctx.moveTo(pr.x + pr.size * 0.2, pr.y - pr.size * 0.25);
    ctx.lineTo(pr.x + pr.size * 0.7, pr.y - pr.size * 0.25);
    ctx.stroke();

    // Moño rosa característico
    ctx.fillStyle = '#ff1493';
    // Lazo izquierdo
    ctx.beginPath();
    ctx.ellipse(pr.x - pr.size * 0.4, pr.y - pr.size * 1.1, pr.size * 0.35, pr.size * 0.25, -0.5, 0, Math.PI * 2);
    ctx.fill();
    // Lazo derecho
    ctx.beginPath();
    ctx.ellipse(pr.x + pr.size * 0.4, pr.y - pr.size * 1.1, pr.size * 0.35, pr.size * 0.25, 0.5, 0, Math.PI * 2);
    ctx.fill();
    // Centro del moño
    ctx.beginPath();
    ctx.arc(pr.x, pr.y - pr.size * 1.1, pr.size * 0.15, 0, Math.PI * 2);
    ctx.fill();

    // Texto "Entregar Corona"
    if (game.player.hasCrown && !game.crownAnimation.active) {
        ctx.fillStyle = '#fff';
        ctx.strokeStyle = '#ff69b4';
        ctx.lineWidth = 4;
        ctx.font = 'bold 18px Arial';
        ctx.textAlign = 'center';
        ctx.strokeText('👑 Entregar Corona', pr.x, pr.y + pr.size + 35);
        ctx.fillText('👑 Entregar Corona', pr.x, pr.y + pr.size + 35);
    }

    // Corona en Hello Kitty después de entregarla
    if (game.princess.crownDelivered) {
        ctx.save();
        ctx.translate(pr.x, pr.y - pr.size * 1.35);
        
        ctx.fillStyle = '#ffd700';
        ctx.strokeStyle = '#ff8c00';
        ctx.lineWidth = 2.5;

        ctx.beginPath();
        ctx.moveTo(0, 3);
        ctx.lineTo(-12, -3);
        ctx.lineTo(-9, -12);
        ctx.lineTo(-4, -3);
        ctx.lineTo(0, -15);
        ctx.lineTo(4, -3);
        ctx.lineTo(9, -12);
        ctx.lineTo(12, -3);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Gemas en la corona
        ctx.fillStyle = '#ff1493';
        ctx.beginPath();
        ctx.arc(-9, -8, 3, 0, Math.PI * 2);
        ctx.arc(0, -11, 3, 0, Math.PI * 2);
        ctx.arc(9, -8, 3, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
    }
}

function updateCrownAnimation() {
    if (!game.crownAnimation.active) return;

    game.crownAnimation.progress += 0.02;

    if (game.crownAnimation.progress >= 1) {
        game.crownAnimation.active = false;
        game.princess.crownDelivered = true;
        game.gameComplete = true;
        messageDiv.style.display = 'block';
        createSparkles(game.princess.x, game.princess.y - game.princess.size);
        return;
    }

    const t = game.crownAnimation.progress;
    const easeT = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;

    game.crown.x = game.crownAnimation.startX + (game.princess.x - game.crownAnimation.startX) * easeT;
    game.crown.y = game.crownAnimation.startY + (game.princess.y - game.princess.size * 1.3 - game.crownAnimation.startY) * easeT - Math.sin(t * Math.PI) * 60;
    
    game.crown.rotation += 0.2;

    // Partículas mágicas
    if (Math.random() > 0.6) {
        createSparkles(game.crown.x, game.crown.y);
    }
}

function update() {
    // Mover jugador
    if (game.keys['ArrowUp'] || game.keys['w']) {
        game.player.y = Math.max(game.player.size + 20, game.player.y - game.player.speed);
    }
    if (game.keys['ArrowDown'] || game.keys['s']) {
        game.player.y = Math.min(canvas.height - game.player.size - 20, game.player.y + game.player.speed);
    }
    if (game.keys['ArrowLeft'] || game.keys['a']) {
        game.player.x = Math.max(game.player.size + 20, game.player.x - game.player.speed);
    }
    if (game.keys['ArrowRight'] || game.keys['d']) {
        game.player.x = Math.min(canvas.width - game.player.size - 20, game.player.x + game.player.speed);
    }

    // Colisión con corona
    if (!game.crown.collected) {
        const dx = game.player.x - game.crown.x;
        const dy = game.player.y - game.crown.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < game.player.size + game.crown.size) {
            game.crown.collected = true;
            game.player.hasCrown = true;
            createSparkles(game.crown.x, game.crown.y);
        }
    }

    // Colisión con princesa
    if (game.player.hasCrown && !game.crownAnimation.active && !game.gameComplete) {
        const dx = game.player.x - game.princess.x;
        const dy = game.player.y - game.princess.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < game.player.size + game.princess.size) {
            game.crownAnimation.active = true;
            game.crownAnimation.progress = 0;
            game.crownAnimation.startX = game.player.x;
            game.crownAnimation.startY = game.player.y - 40;
            game.crown.x = game.crownAnimation.startX;
            game.crown.y = game.crownAnimation.startY;
            game.player.hasCrown = false;
        }
    }

    updateCrownAnimation();
}

function drawCloud(x, y, size) {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.arc(x + size * 0.8, y, size * 0.8, 0, Math.PI * 2);
    ctx.arc(x + size * 1.5, y, size * 0.9, 0, Math.PI * 2);
    ctx.arc(x + size * 0.7, y - size * 0.5, size * 0.7, 0, Math.PI * 2);
    ctx.fill();
}

function drawTree(x, y) {
    // Tronco
    ctx.fillStyle = '#8b4513';
    ctx.fillRect(x - 10, y, 20, 40);

    // Hojas
    ctx.fillStyle = '#98d98e';
    ctx.beginPath();
    ctx.arc(x, y, 30, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.beginPath();
    ctx.arc(x - 20, y + 10, 20, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.beginPath();
    ctx.arc(x + 20, y + 10, 20, 0, Math.PI * 2);
    ctx.fill();
}

function draw() {
    // Fondo degradado rosa
    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    gradient.addColorStop(0, '#ffecd2');
    gradient.addColorStop(0.5, '#ffb6d9');
    gradient.addColorStop(1, '#fcb69f');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Nubes decorativas
    drawCloud(100, 80, 25);
    drawCloud(canvas.width - 120, 100, 30);
    drawCloud(canvas.width / 2, 60, 20);

    // Camino rosa
    ctx.fillStyle = '#ffcce0';
    ctx.fillRect(0, canvas.height - 80, canvas.width, 60);
    
    // Detalles del camino
    ctx.strokeStyle = '#ffb3d9';
    ctx.lineWidth = 2;
    for (let i = 0; i < canvas.width; i += 30) {
        ctx.beginPath();
        ctx.moveTo(i, canvas.height - 80);
        ctx.lineTo(i + 15, canvas.height - 20);
        ctx.stroke();
    }

    // Árboles decorativos
    drawTree(100, canvas.height - 150);
    drawTree(canvas.width - 100, 150);

    // Flores decorativas
    for (let i = 50; i < canvas.width; i += 100) {
        ctx.fillStyle = '#ff69b4';
        ctx.beginPath();
        ctx.arc(i, canvas.height - 100, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffd700';
        ctx.beginPath();
        ctx.arc(i, canvas.height - 100, 3, 0, Math.PI * 2);
        ctx.fill();
    }

    drawCrown();
    drawPrincess();
    drawPlayer();

    // Corona sobre el jugador
    if (game.player.hasCrown && !game.crownAnimation.active) {
        ctx.save();
        ctx.translate(game.player.x, game.player.y - game.player.size - 25);
        ctx.scale(0.7, 0.7);
        
        ctx.fillStyle = '#ffd700';
        ctx.strokeStyle = '#ff8c00';
        ctx.lineWidth = 2;

        ctx.beginPath();
        ctx.moveTo(0, 5);
        ctx.lineTo(-15, -5);
        ctx.lineTo(-10, -15);
        ctx.lineTo(-5, -5);
        ctx.lineTo(0, -20);
        ctx.lineTo(5, -5);
        ctx.lineTo(10, -15);
        ctx.lineTo(15, -5);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.restore();
    }
}

function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

gameLoop();