// outputs
const score = document.getElementById("score");
const bestScore = document.getElementById("best-score");
const wordCounter = document.getElementById("word-counter");
const progressFill = document.getElementById("progress-fill");
// screens
const startScreen = document.getElementById("start-screen");
const gameScreen = document.getElementById("game-screen");
const resultScreen = document.getElementById("result-screen");
// buttons
const startBtn = document.getElementById("start-button");
const hearBtn = document.getElementById("hear-btn");
const nextBtn = document.getElementById("next-btn");
const playAgainBtn = document.getElementById("play-again-btn");
// game elements
const hintText = document.getElementById("hint-text");
const answerInput = document.getElementById("answer-input");
const answerForm = document.getElementById("answer-form");
const feedback = document.getElementById("feedback");
const finalScore = document.getElementById("final-score");
const newBest = document.getElementById("new-best");

const wordBank = {
    easy: [
        { word: 'cat', hint: 'A small furry pet that meows' },
        { word: 'dog', hint: 'A loyal pet that barks' },
        { word: 'sun', hint: 'The star at the center of our solar system' },
        { word: 'book', hint: 'A collection of pages with words and stories' },
        { word: 'rain', hint: 'Water that falls from clouds in the sky' },
        { word: 'fish', hint: 'An animal that lives and breathes underwater' },
        { word: 'milk', hint: 'A white drink that comes from cows' },
        { word: 'tree', hint: 'A tall plant with a trunk, branches and leaves' },
        { word: 'bird', hint: 'A feathered animal that can fly' },
        { word: 'cake', hint: 'A sweet baked dessert eaten at celebrations' },
    ],
    medium: [
        { word: 'jungle', hint: 'A dense tropical forest full of wildlife' },
        { word: 'planet', hint: 'A large body that orbits a star' },
        { word: 'castle', hint: 'A large medieval stone fortress' },
        { word: 'mirror', hint: 'A surface that reflects your image' },
        { word: 'bridge', hint: 'A structure built to cross a river or gap' },
        { word: 'frozen', hint: 'Turned to ice due to very cold temperature' },
        { word: 'cactus', hint: 'A prickly desert plant that stores water' },
        { word: 'magnet', hint: 'An object that attracts metal' },
        { word: 'silent', hint: 'Making no sound at all' },
        { word: 'cannon', hint: 'A large heavy gun that fires metal balls' },
    ],
    hard: [
        { word: 'necessary', hint: 'Something that is absolutely required' },
        { word: 'rhythm', hint: 'A strong regular repeated pattern of sound' },
        { word: 'conscience', hint: 'An inner sense of right and wrong' },
        { word: 'phenomenon', hint: 'A remarkable or extraordinary occurrence' },
        { word: 'photosynthesis', hint: 'Plants converting sunlight into food using CO₂ and water' },
        { word: 'miscellaneous', hint: 'A mixed variety of different things' },
        { word: 'exaggerate', hint: 'To make something seem larger or more extreme than it is' },
        { word: 'bureaucracy', hint: 'A system of government with many complicated rules' },
        { word: 'surveillance', hint: 'Close observation of a person or group' },
        { word: 'acknowledge', hint: 'To accept or admit the truth of something' },
    ],
    hardest: [
        { word: 'Onomatopoeia', hint: 'the -poeia ending trips almost everyone up' },
        { word: 'Bureaucracy', hint: 'that -eau- followed by -cracy' },
        { word: 'Conscientious', hint: 'the sci in the middle plus the -tious ending' },
        { word: 'Mispell', hint: 'ironically, people forget it has a double s' },
        { word: 'Surveillance', hint: 'the -eill- cluster is easy to scramble' },
        { word: 'Rhythm', hint: 'barely any vowels to hold onto' }

    ]
};

let words = [];

let currentIndex = 0;
let currentScore = 0;
let currentWord = '';

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function getwords() {
    const difficulty = document.querySelector('input[name="difficulty"]:checked').value;
    words = shuffle([...wordBank[difficulty]]);
}

function loadWord(index) {
    currentWord = words[index].word;
    hintText.textContent = words[index].hint;
    wordCounter.textContent = `Word ${index + 1} of ${words.length}`;
    updateProgress();
    nextBtn.hidden = true;
    answerInput.disabled = false;
    answerInput.value = '';
    feedback.textContent = '';
    feedback.className = '';

    const voiceOn = document.querySelector('input[name="voice"]:checked').value === 'on';
    if (voiceOn) {
        speakWord(currentWord);
    }
}

function speakWord(word) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = 'en-US';
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
}

function showScreen(screen) {
    startScreen.hidden = true;
    gameScreen.hidden = true;
    resultScreen.hidden = true;
    screen.hidden = false;
}

function showResults() {
    finalScore.textContent = `${currentScore} / ${words.length}`;
    resultScreen.hidden = false;
    score.textContent = `Score: ${currentScore}`;
    updateProgress();

    const savedBest = parseInt(localStorage.getItem('bestScore')) || 0;
    if (currentScore > savedBest) {
        localStorage.setItem('bestScore', currentScore);
        bestScore.textContent = `Best: ${currentScore}`;
    }
}

function updateProgress() {
    const percentage = ((currentIndex + 1) / words.length) * 100;
    progressFill.style.width = percentage + '%';
}

answerForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const playerAnswer = answerInput.value.trim().toLowerCase();
    const correctAnswer = currentWord.toLowerCase();

    if (playerAnswer === correctAnswer) {
        currentScore++;
        feedback.textContent = 'correct! +1 point';
        feedback.className = 'correct';
    } else {
        feedback.textContent = `Wrong! the answer was: ${currentWord}`;
        feedback.className = 'wrong';
    }

    nextBtn.hidden = false;
    // answerInput.disabled = true;
});

nextBtn.addEventListener('click', () => {
    currentIndex++;

    if (currentIndex < words.length) {
        loadWord(currentIndex);
    } else {
        showResults();
    }
});

startBtn.addEventListener('click', () => {
    getwords();
    currentIndex = 0;
    currentScore = 0;
    showScreen(gameScreen);
    loadWord(currentIndex);
});

hearBtn.addEventListener('click', () => {
    const voiceOn = document.querySelector('input[name="voice"]:checked').value === 'on';
    if (voiceOn) speakWord(currentWord);
});

playAgainBtn.addEventListener('click', () => {
    currentIndex = 0;
    currentScore = 0;
    feedback.textContent = '';
    feedback.className = '';
    answerInput.value = '';
    answerInput.disabled = false;
    nextBtn.hidden = true;
    resultScreen.hidden = true;
    progressFill.style.width = '0%';
    score.textContent = 'Score: 0';
    wordCounter.textContent = 'Word 1 of 10';
    showScreen(startScreen);
});

