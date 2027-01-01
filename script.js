function getComputerChoice() {
    return numToChoice(Math.floor(3 * Math.random())); // 0 1 2
}

function numToChoice(num) {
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

function choiceToNum(choice) {
    switch (choice) {
        case 'rock':
            return 0;
            break;
        case 'paper':
            return 1;
            break;
        case 'scissors':
            return 2;
            break;
        default: 
            return -1;
    }
}

function getHumanChoice() {
    return prompt("rock, paper, or scissors?");
}

function playGame() {
    let humanScore = 0;
    let computerScore = 0;

    function playRound(humanChoice, computerChoice) {
        let humanNum = choiceToNum(humanChoice);
        let computerNum = choiceToNum(computerChoice);
        let result = (humanNum - computerNum + 3) % 3;
        switch (result) {
            case 0:
                console.log("draw! " + humanChoice + " ties " + computerChoice);
                break;
            case 1:
                console.log("you win! " + humanChoice + " beats " + computerChoice);
                humanScore++;
                break;
            case 2:
                console.log("you lose! " + humanChoice + " loses to " + computerChoice);
                computerScore++;
                break;
            default:
                break;
        }
        console.log("Score: " + humanScore + " " + computerScore);
    }

    for (let i = 0; i < 5; i++) {
        playRound(getHumanChoice(), getComputerChoice());
    }
}

playGame();