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
    
    
    
    

function humanchoice() {
    let user = prompt("Enter your choice:");
    return user;
}

function playGame() {

    let humanscore = 0;
    let computerscore = 0;

    function playRound(humanchoice, computerchoice) {
        humanchoice = humanchoice.toLowerCase();

    if (humanchoice === computerchoice) {
        console.log("It's a tie!");
    }

    else if (
        (humanchoice === "rock" && computerchoice === "scissors") ||
        (humanchoice === "paper" && computerchoice === "rock") ||
        (humanchoice === "scissors" && computerchoice === "paper")
    ) {
        humanscore++;
        console.log(`You win! ${humanchoice} beats ${computerchoice}`);
    }

    else {
        computerscore++;
        console.log(`You lose! ${computerchoice} beats ${humanchoice}`);
    }
}
    

    playRound(humanchoice(), getcomputerchoice());
    playRound(humanchoice(), getcomputerchoice());
    playRound(humanchoice(), getcomputerchoice());
    playRound(humanchoice(), getcomputerchoice());
    playRound(humanchoice(), getcomputerchoice());

    console.log(`Final Score`);
    console.log(`Human: ${humanscore}`);
    console.log(`Computer: ${computerscore}`);

    if (humanscore > computerscore) {
        console.log(" You won the game!");
    } else if (computerscore > humanscore) {
        console.log(" Computer won the game!");
    } else {
        console.log(" It's a tie!");
    }
}


playGame();
