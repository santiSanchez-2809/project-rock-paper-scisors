/*
function playGame(){


    for(let i = 0; i < 5; i++){
        const humanSelection = getHumanChoice(); 
        const computerSelection = getComputerChoice();

        playRound(humanSelection, computerSelection); 
    }

    if(humanScore > computerScore) {
        console.log("You won the game!");
    } else if(humanScore === computerScore){
        console.log("It's a draw!"); 
    }else{
        console.log("The computer wins the game!");
    }
    
}
playGame()
*/

/*
    function getHumanChoice(){
        return prompt("Rock, paper or scisors?",""); 
    }
    */

function getComputerChoice(){
    const choices = ["rock", "paper", "scissors"]; 
    return choices[Math.floor(Math.random() * 3)];  
}


let humanScore = 0;
let computerScore = 0;


function playRound(humanChoice, computerChoice){
    humanChoice = humanChoice.toLowerCase()
    let result;

    let resultDisplay = document.querySelector("#result"); 

    if(humanChoice === "rock" && computerChoice === "scisors"
        || humanChoice === "paper" && computerChoice === "rock"
        || humanChoice === "scisors" && computerChoice === "paper"
    ){
        result = 0; 
        humanScore++; 
    }else if(humanChoice === computerChoice){
        result = 1; 
    }else{
        result = 2;
        computerScore++;
    }

    switch (result) {
        case 0:
            resultDisplay.textContent = `You win! ${humanChoice} beats ${computerChoice}.`; 
            break;
        case 1: 
            resultDisplay.textContent = `It's a draw! You both chose ${humanChoice}.`; 
            break;
        default: 
            resultDisplay.textContent = `You lose! ${computerChoice} beats ${humanChoice}.`; 
    }   
    if(humanScore === 5){
        resultDisplay.textContent += "\n5 rounds won! You win the game"; 
        humanScore = 0; 
    }
    if(computerScore === 5){
        resultDisplay.textContent += "\n5 rounds lost! You lose to the computer"; 
        computerScore = 0;
    }
}

let rockButton = document.querySelector("#rock");
let paperButton = document.querySelector("#paper");
let scisorsButton = document.querySelector("#scisors"); 

document.querySelectorAll(".choice").forEach(button => {
    button.addEventListener("click", (e) => {
        const humanChoice = e.target.dataset.choice; 
        playRound(humanChoice, getComputerChoice()); 
    })
})