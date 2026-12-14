let gameActive = false;
let timeRemaining = 30;
let clickCount = 0;
let timerInterval = null;

const gameButton = document.getElementById('gameButton');
const resetButton = document.getElementById('resetButton');
const timerDisplay = document.getElementById('timer');
const clicksDisplay = document.getElementById('clicks');
const resultDiv = document.getElementById('result');
const finalScoreDisplay = document.getElementById('finalScore');

gameButton.addEventListener('click', () => {
    if (!gameActive) {
        startGame();
    } else {
        clickCount++;
        clicksDisplay.textContent = clickCount;
    }
});

resetButton.addEventListener('click', resetGame);

function startGame() {
    gameActive = true;
    clickCount = 0;
    timeRemaining = 30;
    clicksDisplay.textContent = clickCount;
    resultDiv.style.display = 'none';
    gameButton.textContent = 'CLICK!';
    gameButton.disabled = false;
    resetButton.disabled = true;
    
    timerInterval = setInterval(() => {
        timeRemaining--;
        timerDisplay.textContent = timeRemaining;
        
        if (timeRemaining <= 0) {
            endGame();
        }
    }, 1000);
}

function endGame() {
    gameActive = false;
    clearInterval(timerInterval);
    gameButton.disabled = true;
    gameButton.textContent = 'START';
    resetButton.disabled = false;
    
    finalScoreDisplay.textContent = clickCount;
    resultDiv.style.display = 'block';
}

function resetGame() {
    gameActive = false;
    timeRemaining = 30;
    clickCount = 0;
    clearInterval(timerInterval);
    
    timerDisplay.textContent = timeRemaining;
    clicksDisplay.textContent = clickCount;
    gameButton.textContent = 'START';
    gameButton.disabled = false;
    resetButton.disabled = false;
    resultDiv.style.display = 'none';
}
