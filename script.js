let gameActive = false;
let timeRemaining = 30;
let clickCount = 0;
let timerInterval = null;
let userId = null;
let userRecord = 0;
let resetCount = 0;
let resetTimestamps = [];

const gameButton = document.getElementById('gameButton');
const resetButton = document.getElementById('resetButton');
const timerDisplay = document.getElementById('timer');
const resultDiv = document.getElementById('result');
const finalScoreDisplay = document.getElementById('finalScore');
const recordUpdateDisplay = document.getElementById('recordUpdate');
const userRecordDisplay = document.getElementById('userRecord');
const resetInfoDisplay = document.getElementById('resetInfo');

// Initialize user and load data
function initializeUser() {
    userId = getCookie('userId');
    
    if (!userId) {
        userId = 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
        setCookie('userId', userId, 365);
    }
    
    userRecord = parseInt(getCookie('userRecord_' + userId) || '0');
    userRecordDisplay.textContent = userRecord;
    
    loadResetData();
    updateResetInfo();
}

// Cookie management
function setCookie(name, value, days) {
    const expires = new Date();
    expires.setTime(expires.getTime() + (days * 24 * 60 * 60 * 1000));
    document.cookie = name + '=' + value + ';expires=' + expires.toUTCString() + ';path=/';
}

function getCookie(name) {
    const nameEQ = name + '=';
    const cookies = document.cookie.split(';');
    for (let i = 0; i < cookies.length; i++) {
        let cookie = cookies[i].trim();
        if (cookie.indexOf(nameEQ) === 0) {
            return cookie.substring(nameEQ.length);
        }
    }
    return null;
}

// Reset tracking
function loadResetData() {
    const resetData = getCookie('resetData_' + userId);
    if (resetData) {
        resetTimestamps = JSON.parse(resetData);
        // Remove timestamps older than 24 hours
        const now = Date.now();
        resetTimestamps = resetTimestamps.filter(timestamp => (now - timestamp) < 24 * 60 * 60 * 1000);
        saveResetData();
    }
}

function saveResetData() {
    setCookie('resetData_' + userId, JSON.stringify(resetTimestamps), 1);
}

function updateResetInfo() {
    const remaining = 2 - resetTimestamps.length;
    if (remaining > 0) {
        resetInfoDisplay.textContent = `Resets available today: ${remaining}`;
        resetButton.disabled = false;
    } else {
        resetInfoDisplay.textContent = 'No resets available today. Try again in 24 hours.';
        resetButton.disabled = true;
    }
}

function canReset() {
    return resetTimestamps.length < 2;
}

function useReset() {
    if (canReset()) {
        resetTimestamps.push(Date.now());
        saveResetData();
        updateResetInfo();
        return true;
    }
    return false;
}

gameButton.addEventListener('click', () => {
    if (!gameActive) {
        startGame();
    } else {
        clickCount++;
        gameButton.textContent = clickCount;
    }
});

resetButton.addEventListener('click', () => {
    if (useReset()) {
        resetGame();
    }
});

function startGame() {
    gameActive = true;
    clickCount = 0;
    timeRemaining = 30;
    gameButton.textContent = '0';
    gameButton.disabled = false;
    resetButton.disabled = true;
    resultDiv.style.display = 'none';
    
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
    
    // Update high score if needed
    if (clickCount > userRecord) {
        userRecord = clickCount;
        setCookie('userRecord_' + userId, userRecord, 365);
        userRecordDisplay.textContent = userRecord;
        recordUpdateDisplay.textContent = '🎉 New Record!';
    } else if (clickCount === userRecord && userRecord > 0) {
        recordUpdateDisplay.textContent = 'Tied your record!';
    } else {
        recordUpdateDisplay.textContent = `Your record: ${userRecord} clicks`;
    }
    
    finalScoreDisplay.textContent = clickCount;
    resultDiv.style.display = 'block';
    
    updateResetInfo();
}

function resetGame() {
    gameActive = false;
    timeRemaining = 30;
    clickCount = 0;
    clearInterval(timerInterval);
    
    timerDisplay.textContent = timeRemaining;
    gameButton.textContent = 'START';
    gameButton.disabled = false;
    resultDiv.style.display = 'none';
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', initializeUser);
