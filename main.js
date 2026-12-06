let humanScore = 0;
let computerScore = 0;
function getComputerChoice() {
  const random_num = Math.floor(Math.random() * 3 + 1);
  let result = "";
  if (random_num == 1) {
    result = "rock";
  } else if (random_num == 2) {
    result = "paper";
  } else {
    result = "scissors";
  }
  return result;
}
function getHumanChoice() {
  const userChoice = prompt(
    "Enter your choice, choose from: 'rock', 'paper' or 'scissors'",
  );
  return userChoice;
}

function playRound(humanChoice, computerChoice) {
  let msg = "";
  humanChoice = humanChoice.toLowerCase();
  if (humanChoice == "rock") {
    if (computerChoice == "rock") msg = "Tie no one wins";
    else if (computerChoice == "paper") {
      msg = "Computer wins paper beats rock";
      computerScore++;
    } else {
      msg = "You win rock beats scissors";
      humanScore++;
    }
  } else if (humanChoice == "paper") {
    if (computerChoice == "paper") msg = "Tie no one wins";
    else if (computerChoice == "rock") {
      msg = "You win paper beats rock";
      humanScore++;
    } else {
      msg = "Computer wins scissors beats paper";
      computerScore++;
    }
  } else if (humanChoice == "scissors") {
    if (computerChoice == "scissors") msg = "Tie no one wins";
    else if (computerChoice == "rock") {
      msg = "Computer wins rock beats scissors";
      computerScore++;
    } else {
      msg = "You win scissors beats paper";
      humanScore++;
    }
  }
  console.log(`Human Score: ${humanScore}`);
  console.log(`Computer Score: ${computerScore}`);
  console.log(msg);
}

function playGame() {
  playRound(getHumanChoice(), getComputerChoice());
  playRound(getHumanChoice(), getComputerChoice());
  playRound(getHumanChoice(), getComputerChoice());
  playRound(getHumanChoice(), getComputerChoice());
  playRound(getHumanChoice(), getComputerChoice());
  console.log(`Final Scores: Computer: ${computerScore} You: ${humanScore}`);
}
playGame();
