// Caching the DOM elements for performance
let userScore = 0;
let computerScore = 0;
const userScore_span = document.getElementById("user-score");
const computerScore_span = document.getElementById("comp-score");
const result_p = document.querySelector(".result > p");
const rock_div = document.getElementById("rock");
const paper_div = document.getElementById("paper");
const scissors_div = document.getElementById("scissors");
const resetButton = document.getElementById("reset-button");

// New elements for modal and computer's choice
const rulesButton = document.getElementById("rules-button");
const rulesModal = document.getElementById("rules-modal");
const closeButton = document.querySelector(".close-button");
const computerChoiceDisplay = document.getElementById("computer-choice-display");
const choicesDiv = document.querySelector('.choices');

// --- CHECK THIS OBJECT ---
// Object to hold image paths for easier management
const imagePaths = {
    rock: 'public/image/stone.png',
    paper: 'public/image/paper.png',
    scissors: 'public/image/scissor.png',
    // Ensure this line points to your computer image
    placeholder: 'public/image/Comp.png'
};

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
    result_p.textContent = `${capitalize(userChoice)} beats ${capitalize(computerChoice)}. You win! 🔥`;
    document.getElementById(userChoice).classList.add('green-glow');
}

function lose(userChoice, computerChoice) {
    computerScore++;
    computerScore_span.textContent = computerScore;
    result_p.textContent = `${capitalize(computerChoice)} beats ${capitalize(userChoice)}. You lose... 😭`;
    document.getElementById(userChoice).classList.add('red-glow');
}

function draw(userChoice, computerChoice) {
    result_p.textContent = `${capitalize(userChoice)} equals ${capitalize(computerChoice)}. It's a draw. 🤝`;
    document.getElementById(userChoice).classList.add('gray-glow');
}

function game(userChoice) {
    choicesDiv.classList.add('no-clicking'); // Prevent further clicks
    clearGlows();
    result_p.textContent = "Computer is thinking...";

    // "Thinking" animation
    let thinkingInterval = setInterval(() => {
        const randomChoice = getComputerChoice();
        computerChoiceDisplay.innerHTML = `<img src="${imagePaths[randomChoice]}" alt="${randomChoice}">`;
    }, 100);

    // After a delay, reveal the choice and result
    setTimeout(() => {
        clearInterval(thinkingInterval); // Stop the animation

        const computerChoice = getComputerChoice();
        computerChoiceDisplay.innerHTML = `<img src="${imagePaths[computerChoice]}" alt="${computerChoice}">`;
        computerChoiceDisplay.classList.add('pop-in');

        switch (userChoice + computerChoice) {
            case "rockscissors": case "paperrock": case "scissorspaper":
                win(userChoice, computerChoice);
                computerChoiceDisplay.classList.add('red-glow'); // Computer loses
                break;
            case "rockpaper": case "paperscissors": case "scissorsrock":
                lose(userChoice, computerChoice);
                computerChoiceDisplay.classList.add('green-glow'); // Computer wins
                break;
            case "rockrock": case "paperpaper": case "scissorsscissors":
                draw(userChoice, computerChoice);
                computerChoiceDisplay.classList.add('gray-glow');
                break;
        }
        choicesDiv.classList.remove('no-clicking'); // Allow clicks again
    }, 1000); // 1-second "thinking" time
}

// --- CHECK THIS FUNCTION ---
function resetGame() {
    userScore = 0;
    computerScore = 0;
    userScore_span.textContent = userScore;
    computerScore_span.textContent = computerScore;
    result_p.textContent = "Make your move to begin!";
    clearGlows();
    // This line must use the correct key from the imagePaths object
    computerChoiceDisplay.innerHTML = `<img src="${imagePaths.placeholder}" alt="Computer">`;
}

// Modal Logic
function openModal() { rulesModal.classList.remove('hidden'); }
function closeModal() { rulesModal.classList.add('hidden'); }

function main() {
    rock_div.addEventListener('click', () => game("rock"));
    paper_div.addEventListener('click', () => game("paper"));
    scissors_div.addEventListener('click', () => game("scissors"));
    resetButton.addEventListener('click', resetGame);
    
    rulesButton.addEventListener('click', openModal);
    closeButton.addEventListener('click', closeModal);
    window.addEventListener('click', (event) => {
        if (event.target == rulesModal) {
            closeModal();
        }
    });
}

main();