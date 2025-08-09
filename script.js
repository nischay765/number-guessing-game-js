// 🎯 Features:
// 1. Random Number Guess (1-100)
// 2. Max 10 Attempts
// 3. Restart Button
// 4. Polished Code

// DOM Elements
const input = document.querySelector('#guess-input');
const btn = document.querySelector('#guess-btn');
const p = document.querySelector('#message');
const restartBtn = document.querySelector('#restart-btn');

let randomNum = Math.floor(Math.random() * 100) + 1;
let attempts = 0;
const maxAttempts = 10;

console.log(randomNum); // For testing

// Handle Guess
btn.addEventListener('click', () => {
    let value = Number(input.value);

    // Validation
    if (!value || value > 100 || value < 1) {
        p.textContent = '⚠ Please enter a number between 1 and 100';
        p.style.color = 'yellow';
        input.value = '';
        return;
    }

    attempts++;

    if (value === randomNum) {
        p.textContent = `🎉 Correct! You guessed in ${attempts} attempt(s).`;
        p.style.color = 'lime';
        gameOver();
    } else if (value < randomNum) {
        p.textContent = `📉 Too low! Attempts left: ${maxAttempts - attempts}`;
        p.style.color = 'orange';
    } else {
        p.textContent = `📈 Too high! Attempts left: ${maxAttempts - attempts}`;
        p.style.color = 'orange';
    }

    input.value = '';

    // Check if attempts finished
    if (attempts >= maxAttempts && value !== randomNum) {
        p.textContent = `❌ Game Over! The number was ${randomNum}`;
        p.style.color = 'red';
        gameOver();
    }
});

// Restart Game
restartBtn.addEventListener('click', () => {
    randomNum = Math.floor(Math.random() * 100) + 1;
    attempts = 0;
    console.log(randomNum); // For testing
    p.textContent = '';
    input.disabled = false;
    btn.disabled = false;
    restartBtn.style.display = 'none';
    input.value = '';
});

// Game Over Handler
function gameOver() {
    input.disabled = true;
    btn.disabled = true;
    restartBtn.style.display = 'inline-block';
}


