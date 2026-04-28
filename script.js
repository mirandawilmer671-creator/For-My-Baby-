function nextScreen(current) {
    const currentScreen = document.getElementById(`screen${current}`);
    const nextScreen = document.getElementById(`screen${current + 1}`);
    
    // Iniciar audio al primer clic
    if (current === 0) {
        const audio = document.getElementById('audioSurprise');
        audio.play().catch(e => console.log("Audio play blocked by browser"));
    }

    currentScreen.classList.add('hidden');
    
    setTimeout(() => {
        currentScreen.style.display = 'none';
        nextScreen.style.display = 'flex';
        setTimeout(() => {
            nextScreen.classList.remove('hidden');
        }, 50);
    }, 600);
}

function prevScreen(current) {
    const currentScreen = document.getElementById(`screen${current}`);
    const prevScreen = document.getElementById(`screen${current - 1}`);

    currentScreen.classList.add('hidden');
    
    setTimeout(() => {
        currentScreen.style.display = 'none';
        prevScreen.style.display = 'flex';
        setTimeout(() => {
            prevScreen.classList.remove('hidden');
        }, 50);
    }, 600);
}

// Corazones automáticos
function createHeart() {
    const container = document.getElementById('heart-container');
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.innerHTML = '💗';
    heart.style.left = Math.random() * 100 + 'vw'; 
    heart.style.fontSize = Math.random() * 15 + 20 + 'px';
    heart.style.animationDuration = Math.random() * 2 + 3 + 's';
    container.appendChild(heart);
    setTimeout(() => { heart.remove(); }, 5000);
}

// Corazones al tocar la pantalla
function createHeartAt(x, y) {
    const container = document.getElementById('heart-container');
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.innerHTML = '💖';
    heart.style.left = (x - 15) + 'px';
    heart.style.top = (y - 15) + 'px';
    heart.style.fontSize = '25px';
    heart.style.animationName = 'fallTouch';
    heart.style.animationDuration = '1.2s';
    container.appendChild(heart);
    setTimeout(() => { heart.remove(); }, 1200);
}

document.addEventListener('touchmove', (e) => {
    createHeartAt(e.touches[0].clientX, e.touches[0].clientY);
});

setInterval(createHeart, 300);
