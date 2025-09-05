let userscore=0;
let compscore=0;

const choices= document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");

const puserscore=document.querySelector("#user-score");
const pcompscore=document.querySelector("#comp-score");

const gencompchoice = () => {
    const options=["rock","paper","scissors"];
    const randId=Math.floor(Math.random() * 3);
    return options[randId];
}

const drawgame= ( ) => {
    console.log("game was draw");
    msg.innerText="Game was draw play again.";
    msg.style.backgroundColor="black";

}

const showWinner=(userwin,userchoice,compchoice)=>{
    if(userwin){

        userscore++;
        puserscore.innerText= userscore;

        console.log("you win ");
        msg.innerText=`You win!  ${userchoice} beats  ${compchoice}`;
        msg.style.backgroundColor="green";
    }
    else{
        compscore++;
        pcompscore.innerText=compscore;
        console.log("you loose");
        msg.innerText= `You loose ${compchoice} beats ${userchoice}`;
        msg.style.backgroundColor="red";
        
    }
}

const playgame=(userchoice) => {
    console.log("user's choice=",userchoice);
    const compchoice=gencompchoice();
        console.log("computer's choice=",compchoice);
    
        if(userchoice===compchoice){
            drawgame();
    
        }
        else{
            let userwin=true;
            if(userchoice=="rock"){
                //paper,scissors

                userwin=compchoice==="paper"?false :true;
                     
            }
            else if(userchoice==="paper"){
                // rock,scissors
                userwin=compchoice==="scissors"?false:true;

            }
            else{
                //scissors
                userwin=compchoice==="rock"?false:true;
            }
            showWinner(userwin,userchoice,compchoice);

        }
       
};

choices.forEach((choice)=> {
console.log(choice);
choice.addEventListener("click",()=>{
    const userchoice=choice.getAttribute("id");
   console.log("choice was clicked",userchoice); 

   playgame(userchoice);
   

});
});