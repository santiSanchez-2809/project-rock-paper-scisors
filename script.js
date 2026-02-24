function playGame(){
    function getComputerChoice(){
        let num = Math.random(); 
        let answer;

        if(num < 0.33) answer = "rock";
        if(num >= 0.33 && num < 0.66) answer = "paper";
        if(num >= 0.66) answer = "scisors";

        return answer; 
    }

    function getHumanChoice(){
        return prompt("Rock, paper or scisors?",""); 
    }

    function playRound(humanChoice, computerChoice){
        humanChoice = humanChoice.toLowerCase()

        let result;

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
                console.log(`You win! ${humanChoice} beats ${computerChoice}`); 
                break;
            case 1: 
                console.log(`It's a draw! You both chose ${humanChoice}`); 
                break;
            default: 
                console.log(`You lose! ${computerChoice} beats ${humanChoice}`); 
        }
    }
    
    let humanScore = 0;
    let computerScore = 0;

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