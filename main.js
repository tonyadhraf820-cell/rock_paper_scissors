let humanScore = 0;
let computerScore = 0;

function getComputerChoice(){
    const random_num = Math.floor(Math.random() * 3 + 1)
    const result = ""
    if(random_num == 1){
        result = "rock"
    }else if(random_num == 2){
        result = "paper"
    }else{
        result = "scissors"
    }
    return result
}
function getHumanChoice(){
   const userChoice =  prompt("Enter your choice, choose from: 'rock', 'paper' or 'scissors'")
   console.log(userChoice)
}
