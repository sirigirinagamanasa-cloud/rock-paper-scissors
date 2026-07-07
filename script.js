
const rockButton=document.querySelector("#rock");
const paperButton=document.querySelector("#paper");
const scissorsButton=document.querySelector("#scissors");
const resultDiv = document.querySelector("#result");
const playerScore = document.querySelector("#player-score");
const computerScore = document.querySelector("#computer-score");
 let humanscore = 0;
 let computerscore = 0;

console.log(rockButton)
console.log(paperButton)
console.log(scissorsButton)
rockButton.addEventListener("click",function(){
    playRound("rock",getcomputerchoice());
    
});
paperButton.addEventListener("click", function () {
    playRound("paper", getcomputerchoice());
});
scissorsButton.addEventListener("click", function () {
    playRound("scissors", getcomputerchoice());
});

function getcomputerchoice(){
    let random=Math.floor(Math.random()*3)
    if(random===0){
        return "rock";
    }
        else if(random===1){
        return "paper";
        }
        else{
            return "scissors";
        }   

    }
    

    function playRound(humanchoice, computerchoice) {

    if (humanscore === 5 || computerscore === 5) {
        return;
    }

    humanchoice = humanchoice.toLowerCase();

    if (humanchoice === computerchoice) {
        resultDiv.textContent = "It's a tie!";
    }

    else if (
        (humanchoice === "rock" && computerchoice === "scissors") ||
        (humanchoice === "paper" && computerchoice === "rock") ||
        (humanchoice === "scissors" && computerchoice === "paper")
    ) {
        humanscore++;
        playerScore.textContent = humanscore;
        resultDiv.textContent = `You win! ${humanchoice} beats ${computerchoice}`;
    }

    else {
        computerscore++;
        computerScore.textContent = computerscore;
        resultDiv.textContent = `You lose! ${computerchoice} beats ${humanchoice}`;
    }

    if (humanscore === 5) {
    resultDiv.textContent = " Congratulations! You won the game!";

    rockButton.disabled = true;
    paperButton.disabled = true;
    scissorsButton.disabled = true;
}

else if (computerscore === 5) {
    resultDiv.textContent = " Computer won the game!";

    rockButton.disabled = true;
    paperButton.disabled = true;
    scissorsButton.disabled = true;
}
   
    
    
    }