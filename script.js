let userScore = 0; 
let computerScore = 0;

const choices = document.querySelectorAll(".choice")
const msg = document.querySelector("#msg");
const userScorepara = document.querySelector("#userScore");
const computerScorepara = document.querySelector("#computerScore");

const genComputerchoice = () =>
{
const options = ["Stone","Paper","Scissors"]
const randomIdx = Math.floor(Math.random() * 3)
return options[randomIdx];
}

const drawGame = () =>
{
console.log("Game was draw");
msg.innerText = "Game Is Draw , Play Again !";
}

const showWinner = (userWin,userChoice,computerChoice) =>
{
    if(userWin)
    {
        userScore++;
        userScorepara.innerText = userScore;
        console.log("You Are Win !");
        msg.innerText = `You Are Win ! Your ${userChoice} beats ${computerChoice}`;
        msg.style.backgroundColor = "green";
    }
    else
    {
        computerScore++;
        computerScorepara.innerText = computerScore;
        console.log("You Are Lose !");
        msg.innerText = `You Are Lose ! Your ${computerChoice} beats ${userChoice}`;
        msg.style.backgroundColor = "red";
    }
}
const playGame = (userChoice) => 
{
    console.log("userChoice",userChoice);
    const computerChoice = genComputerchoice ();
    console.log("computerChoice",computerChoice);
    if(userChoice === computerChoice)
    {
        drawGame();
    }
    else
    {
        let userWin = "true";
        if(userChoice === "Stone")
        {
            userWin = computerChoice == "Paper" ? false : true;      
        }
        else if(userChoice === "Paper")
        {
            userWin = computerChoice == "Scissors" ? false : true;      
        }
        else
        {
            userWin = computerChoice == "Stone" ? false : true; 
        }
        showWinner(userWin,userChoice,computerChoice);
    }
}

choices.forEach((choice) => 
{
    console.log(choice);
    choice.addEventListener("click", () =>
        {
      const userChoice = choice.getAttribute("id")
      console.log("choice Was clicked",userChoice);
      playGame(userChoice);
    });
} );