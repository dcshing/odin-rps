function getComputerChoice() {
    return Math.floor(3 * Math.random()); // 0 1 2
}

function convertNumToText(num) {
    switch (num) {
        case 0:
            return "rock";
            break;
        case 1: 
            return "paper";
            break;
        case 2: 
            return "scissors";
            break;
        default:
            return "error";
    }
}

function getRoundResult(humanNum, computerNum) {
    humanChoice = convertNumToText(humanNum);
    computerChoice = convertNumToText(computerNum);
    let result = (humanNum - computerNum + 3) % 3;
    let roundResult= ["", 0, 0];
    switch (result) {
        case 0:
            roundResult[0] = `draw! ${humanChoice} ties ${computerChoice}`;
            break;
        case 1:
            roundResult[0] = `you win! ${humanChoice} beats ${computerChoice}`;
            roundResult[1]++;
            break;
        case 2:
            roundResult[0] = `you lose! ${humanChoice} loses to ${computerChoice}`;
            roundResult[2]++;
            break;
        default:
            break;
    }
    return roundResult;
}

function startGame(event) {
    event.target.remove();
    const container = document.querySelector(".container");
    let currRound = 1;
    let humanScore = 0;
    let computerScore = 0;
    let currRoundElement;
    prepareNextRound();

    function endGame(humanWins) {
        const gameOver = document.createElement("div");
        if (humanWins) {
            gameOver.textContent = `victory! final score: ${humanScore}-${computerScore}`;
        }
        else {
            gameOver.textContent = `defeat! final score: ${humanScore}-${computerScore}`;
        }
        container.append(gameOver);
    }
    
    function playRound(humanNum, computerNum) {
        roundResult = getRoundResult(humanNum, computerNum);

        humanScore += roundResult[1];
        computerScore += roundResult[2];

        const result = document.createElement("div");
        const score = document.createElement("div");
        result.textContent = roundResult[0];
        score.textContent = `human: ${humanScore} computer: ${computerScore}`;

        const buttons = currRoundElement.querySelectorAll("button");
        buttons.forEach(button => button.remove());
        currRoundElement.appendChild(result);
        currRoundElement.appendChild(score);
        
        if (humanScore === 5) {
            endGame(true);
        }
        else if (computerScore === 5) {
            endGame(false);
        }
        else {
            currRound++;
            prepareNextRound()
        }
    }

    function prepareNextRound() {
        currRoundElement = document.createElement("div");

        const roundDisplay = document.createElement("div");
        const buttons = [];
        for (let i = 0; i < 3; i++) {
            buttons[i] = document.createElement("button");
            buttons[i].textContent = convertNumToText(i);
        }

        roundDisplay.textContent = `round ${currRound}`;
        buttons.forEach((button, index) => {
            button.addEventListener("click", () => {
                playRound(index, getComputerChoice());
            })
        })

        currRoundElement.appendChild(roundDisplay);
        currRoundElement.append(...buttons);
        container.append(currRoundElement);
    }
}

const startButton = document.querySelector(".start");
startButton.addEventListener("click", startGame);