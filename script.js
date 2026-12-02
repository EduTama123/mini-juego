const holes = document.querySelectorAll('.hole');
const scoreBoard = document.getElementById('score');
const timeBoard = document.getElementById('time');
const startBtn = document.getElementById('start-btn');
const gameOverDiv = document.getElementById('game-over');
const finalMessage = document.getElementById('final-message');

let lastHole;
let timeUp = false;
let score = 0;
let timeLeft = 30;
let gameTimer;

const goodEmojis = ['🎮', '🐱', '🍰', '💖', '🎧', '💬'];
const badEmojis = ['📚', '🥦', '🚬', '☹️', '⏰', '💀']; 

function randomTime(min, max) {
    return Math.round(Math.random() * (max - min) + min);
}

function randomHole(holes) {
    const idx = Math.floor(Math.random() * holes.length);
    const hole = holes[idx];
    if (hole === lastHole) {
        return randomHole(holes);
    }
    lastHole = hole;
    return hole;
}

function peep() {
    const time = randomTime(700, 1100); 
    const hole = randomHole(holes);
    
    const isGood = Math.random() > 0.4; 
    const emojiArray = isGood ? goodEmojis : badEmojis;
    const emoji = emojiArray[Math.floor(Math.random() * emojiArray.length)];

    hole.textContent = emoji;
    hole.classList.add('active');
    hole.dataset.type = isGood ? 'good' : 'bad';

    setTimeout(() => {
        hole.textContent = '';
        hole.classList.remove('active');
        delete hole.dataset.type;
        
        if (!timeUp) peep();
    }, time);
}

function startGame() {
    scoreBoard.textContent = 0;
    timeBoard.textContent = 30;
    score = 0;
    timeLeft = 30;
    timeUp = false;
    gameOverDiv.classList.add('hidden');
    startBtn.classList.add('hidden');

    gameTimer = setInterval(() => {
        timeLeft--;
        timeBoard.textContent = timeLeft;
        if (timeLeft <= 0) {
            clearInterval(gameTimer);
            timeUp = true;
            endGame();
        }
    }, 1000);

    peep();
}

holes.forEach(hole => {
    hole.addEventListener('click', () => {
        if (!hole.classList.contains('active') || timeUp) return;

        const isGood = hole.dataset.type === 'good';
        
        if (isGood) {
            score += 10;
        } else {
            score -= 10;
        }
        
        scoreBoard.textContent = score;

        hole.textContent = '';
        hole.classList.remove('active');
        delete hole.dataset.type;
    });
});

function endGame() {
    startBtn.classList.remove('hidden');
    startBtn.textContent = '¡Jugar de nuevo!';
    gameOverDiv.classList.remove('hidden');

    if (score >= 150) {
        finalMessage.innerHTML = "Tu puntuacion es la mejor. Yoosung está impresionado 🎮✨";
    } else if (score >= 50) {
        finalMessage.innerHTML = "Muy bien jugado, aunque aun no es la maxima puntuacion";
    } else if (score >= 0) {
        finalMessage.innerHTML = "No esta mal, pero podrias hacerlo mejor";
    } else {
        finalMessage.innerHTML = "Parece que no entendiste a la primera, porque no lo intentas de nuevo?";
    }
}

startBtn.addEventListener('click', startGame);