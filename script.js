// Caching the DOM elements for performance
let userScore = localStorage.getItem("userScore") ? parseInt(localStorage.getItem("userScore")) : 0;
let computerScore = localStorage.getItem("compScore") ? parseInt(localStorage.getItem("compScore")) : 0;

const userScore_span = document.getElementById("user-score");
const computerScore_span = document.getElementById("comp-score");
const result_p = document.querySelector(".result > p");
const rock_div = document.getElementById("rock");
const paper_div = document.getElementById("paper");
const scissors_div = document.getElementById("scissors");
const resetButton = document.getElementById("reset-button");

const rulesButton = document.getElementById("rules-button");
const rulesModal = document.getElementById("rules-modal");
const closeButton = document.querySelector(".close-button");
const computerChoiceDisplay = document.getElementById("computer-choice-display");
const choicesDiv = document.querySelector('.choices');

const imagePaths = {
    rock: 'public/image/stone.png',
    paper: 'public/image/paper.png',
    scissors: 'public/image/scissor.png',
    placeholder: 'public/image/Comp.png'
};

// Initial UI Update
userScore_span.textContent = userScore;
computerScore_span.textContent = computerScore;

function getComputerChoice() {
    const choices = ['rock', 'paper', 'scissors'];
    const randomNumber = Math.floor(Math.random() * 3);
    return choices[randomNumber];
}

function capitalize(word) {
    return word.charAt(0).toUpperCase() + word.slice(1);
}

function clearGlows() {
    rock_div.classList.remove('green-glow', 'red-glow', 'gray-glow');
    paper_div.classList.remove('green-glow', 'red-glow', 'gray-glow');
    scissors_div.classList.remove('green-glow', 'red-glow', 'gray-glow');
    computerChoiceDisplay.classList.remove('green-glow', 'red-glow', 'gray-glow', 'pop-in');
}

function win(userChoice, computerChoice) {
    userScore++;
    userScore_span.textContent = userScore;
    localStorage.setItem("userScore", userScore);
    result_p.textContent = `${capitalize(userChoice)} beats ${capitalize(computerChoice)}. You win! 🔥`;
    document.getElementById(userChoice).classList.add('green-glow');
}

function lose(userChoice, computerChoice) {
    computerScore++;
    computerScore_span.textContent = computerScore;
    localStorage.setItem("compScore", computerScore);
    result_p.textContent = `${capitalize(computerChoice)} beats ${capitalize(userChoice)}. You lose... 😭`;
    document.getElementById(userChoice).classList.add('red-glow');
}

function draw(userChoice, computerChoice) {
    result_p.textContent = `${capitalize(userChoice)} equals ${capitalize(computerChoice)}. It's a draw. 🤝`;
    document.getElementById(userChoice).classList.add('gray-glow');
}

function game(userChoice) {
    choicesDiv.classList.add('no-clicking'); 
    clearGlows();
    result_p.textContent = "Computer is thinking...";

    let thinkingInterval = setInterval(() => {
        const randomChoice = getComputerChoice();
        computerChoiceDisplay.innerHTML = `<img src="${imagePaths[randomChoice]}" alt="${randomChoice}">`;
    }, 50);

    setTimeout(() => {
        clearInterval(thinkingInterval); 
        const computerChoice = getComputerChoice();
        computerChoiceDisplay.innerHTML = `<img src="${imagePaths[computerChoice]}" alt="${computerChoice}">`;
        computerChoiceDisplay.classList.add('pop-in');

        switch (userChoice + computerChoice) {
            case "rockscissors": case "paperrock": case "scissorspaper":
                win(userChoice, computerChoice);
                computerChoiceDisplay.classList.add('red-glow'); 
                break;
            case "rockpaper": case "paperscissors": case "scissorsrock":
                lose(userChoice, computerChoice);
                computerChoiceDisplay.classList.add('green-glow'); 
                break;
            case "rockrock": case "paperpaper": case "scissorsscissors":
                draw(userChoice, computerChoice);
                computerChoiceDisplay.classList.add('gray-glow');
                break;
        }
        choicesDiv.classList.remove('no-clicking'); 
    }, 400); 
}

function resetGame() {
    localStorage.removeItem("userScore");
    localStorage.removeItem("compScore");
    
    userScore = 0;
    computerScore = 0;
    userScore_span.textContent = userScore;
    computerScore_span.textContent = computerScore;
    result_p.textContent = "Make your move to begin!";
    clearGlows();
    computerChoiceDisplay.innerHTML = `<img src="${imagePaths.placeholder}" alt="Computer">`;
    
    // Optional: Auto-open rules after a reset
    openModal();
}

function openModal() { rulesModal.classList.remove('hidden'); }
function closeModal() { rulesModal.classList.add('hidden'); }

function main() {
    // --- CONDITIONAL LOGIC ADDED HERE ---
    // Only open rules if scores haven't been saved yet
    const hasPlayedBefore = localStorage.getItem("userScore") || localStorage.getItem("compScore");
    if (!hasPlayedBefore) {
        openModal();
    }

    rock_div.addEventListener('click', () => game("rock"));
    paper_div.addEventListener('click', () => game("paper"));
    scissors_div.addEventListener('click', () => game("scissors"));
    resetButton.addEventListener('click', resetGame);
    rulesButton.addEventListener('click', openModal);
    closeButton.addEventListener('click', closeModal);
    window.addEventListener('click', (event) => {
        if (event.target == rulesModal) closeModal();
    });
}

main();