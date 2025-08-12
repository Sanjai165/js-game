let randomNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;
let timeLeft = 30;
let timerId;

// Canvas for fireworks
const canvas = document.getElementById("fireworksCanvas");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let fireworks = [];

// Fireworks particle class
class FireworkParticle {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.color = color;
        this.radius = Math.random() * 3 + 2;
        this.speedX = Math.random() * 4 - 2;
        this.speedY = Math.random() * 4 - 2;
        this.alpha = 1;
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.alpha -= 0.02;
    }
    draw() {
        ctx.globalAlpha = this.alpha;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
        ctx.globalAlpha = 1;
    }
}

function triggerFireworks() {
    canvas.style.display = "block";
    for (let i = 0; i < 50; i++) {
        fireworks.push(
            new FireworkParticle(
                window.innerWidth / 2,
                window.innerHeight / 2,
                `hsl(${Math.random() * 360}, 100%, 50%)`
            )
        );
    }
    animateFireworks();
    setTimeout(() => {
        fireworks = [];
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        canvas.style.display = "none";
    }, 3000);
}

function animateFireworks() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    fireworks.forEach((p, index) => {
        p.update();
        p.draw();
        if (p.alpha <= 0) fireworks.splice(index, 1);
    });
    if (fireworks.length > 0) requestAnimationFrame(animateFireworks);
}

function startTimer() {
    timerId = setInterval(function(){
        timeLeft--;
        document.getElementById('timer').textContent = timeLeft;
        if(timeLeft <= 0) {
            clearInterval(timerId);
            document.getElementById('btn').disabled = true;
            document.getElementById("loseSound").play();
            display(" Time's up! Game Over. The number was " + randomNumber);
        }
    }, 1000);
}

function guessing() {
    const guess = parseInt(document.getElementById('guessInput').value);
    document.getElementById("playSound").play();

    if (isNaN(guess) || guess < 1 || guess > 100) {
        display(" Please enter a valid number between 1 and 100.");
        return;
    }
    attempts++;

    if (guess === randomNumber) {
        display(" Congratulations! You won the game in " + attempts + " attempts.");
        document.getElementById('btn').disabled = true;
        clearInterval(timerId);
        document.getElementById("winSound").play();
        triggerFireworks();
    } else if (guess < randomNumber) {
        display("📉 Too low! Try a higher number.");
    } else {
        display("📈 Too high! Try a lower number.");
    }
}

function display(msg) {
    const msgElem = document.getElementById('msg');
    msgElem.textContent = msg;
    msgElem.classList.remove('show');
    void msgElem.offsetWidth; // Reset animation
    msgElem.classList.add('show');
}

startTimer();
