let game=document.querySelector("#game");
let boxes=document.querySelectorAll(".box");
let reset=document.querySelector("#reset");
let newGame=document.querySelector("#newGame");
let winner=document.querySelector("#winner");
let draw=document.querySelector("#draw");
let hide=document.querySelector(".hide");
let h1=document.querySelector("h1");
let count=0;
let turnO=true;//player X and player O
let foundwinner=false;

reset.addEventListener("click",()=>{
    boxes.forEach((box)=>{
        box.disabled=false;
        box.innerText="";
        winner.classList.add("hide");
        draw.classList.add("hide");
    })
     turnO=true;
    count=0;
    foundwinner=false; 
});

newGame.addEventListener("click",()=>{
    boxes.forEach((box)=>{
        box.disabled=false;
        box.innerText="";
        winner.classList.add("hide");
         draw.classList.add("hide");
    })  
     turnO=true;
    count=0;
    foundwinner=false;
});

const stop=()=>{
    boxes.forEach((box)=>{
        box.disabled=true;
    })
};

let winPatterns=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],    
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]];

boxes.forEach((box)=>{
box.addEventListener("click",()=>{
    console.log("box was clicked");
    if(turnO)//player O
    {
        
        box.innerText="O";
        box.style.color="blue";
        turnO=false;
        count++;
    }
    else{  //player X
        box.innerText="X";
        box.style.color="red";
        turnO=true;
        count++;
    }
    box.disabled=true;   //once the button is clicked,it should not update its value.it should be permanenent
    checkwinner();
})
})

const checkwinner=()=>
    {
    winPatterns.forEach((arr)=>{
       if(foundwinner)return;
        let posn1val=boxes[arr[0]].innerText;
        let posn2val=boxes[arr[1]].innerText;
        let posn3val=boxes[arr[2]].innerText;
        if(posn1val!=""&&posn2val!=""&&posn3val!=""){
            if(posn1val===posn2val&&posn2val===posn3val){
            console.log(`Player ${posn1val} Winner`);
            winner.innerText=`Congratulations Player ${posn1val} is Winner`;
            winner.classList.remove("hide");
            stop();
            foundwinner=true;
            }
    } 
   
    })
    if((!foundwinner)&&count==9)
        {
            draw.innerText=` 🤝 Match is Draw`;
            draw.classList.remove("hide");
        }
     
};
