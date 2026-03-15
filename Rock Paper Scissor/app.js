let userscore = 0 ;
let compscore = 0 ;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");


const genComputerChoice = () =>{
    const options = ['rock' , 'paper' , 'scissors'];
    const randIdx = Math.floor(Math.random()*3);
    return options[randIdx];
};

const drawGame = () =>{
    
    msg.innerText = "Game Draw:)"
    msg.style.backgroundColor = "#081b31";
}

const showWinner = (userWin , userchoice , compChoice)=>{
    if(userWin){
        userscore++;
        userScorePara.innerText = userscore;
        msg.innerText = `You Win!! your ${userchoice} beats ${compChoice}`;
        msg.style.backgroundColor = "Green";
    }else{
        compscore++;
        compScorePara.innerText = compscore;
        msg.innerText = `You Lose :( ${compChoice} beats your ${userchoice}`
        msg.style.backgroundColor = "Red";
    }
}
const playGame= (userchoice)=>{
    
    const compChoice = genComputerChoice();
    

    if(userchoice===compChoice){
            drawGame();
    }else{
        let userWin = true;
        if(userchoice=='rock'){
            userWin = compChoice==='paper'? false : true;
        }else if(userchoice==='paper'){
            userWin = compChoice==='scissors'?false:true;
        }else{
            userWin = compChoice === 'rock'? false : true;
        }
      showWinner(userWin, userchoice , compChoice);  
    }
};

choices.forEach((choice)=>{
    choice.addEventListener("click", ()=>{
        const userchoice = choice.getAttribute("id");
        playGame(userchoice);
    })
});
