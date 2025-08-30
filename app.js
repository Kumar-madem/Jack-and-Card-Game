let cards=[]
let sum=0;

let card=document.querySelector("#ca");
let sumel=document.querySelector(".sum");
let isAlive=true;
let idbetter=false;
let ram=null;
let ram1=document.getElementById("re");
function save()
{
    let f1=getrandomcard();
    let f2=getrandomcard();
    cards=[f1,f2];
    sum=f1+f2;
    render();
}
function render()
{
    sumel.textContent="SUM:"+sum;
    card.textContent="Cards:" //cards[0] +","+ cards[1];
    for(let i=0;i< cards.length; i++)
    {
        card.textContent += cards[i] +" ";
    }
    if(sum <= 20)
    {
        ram="Do you want to move the next round 😊"
    }
    else if(sum === 21)
    {
        ram="You win 😍"
        idbetter=true;
    }
    else 
    {
       ram="You lose 😢"
        isAlive=false;
    }
    ram1.textContent=ram;
}
 function  newcard()
 {
    let newc=getrandomcard();
    sum=sum+newc;
    cards.push(newc);
    render();
 }
 function reset()
 {
    save()
    sum=0;
    cards=0,0;
 }

 function getrandomcard()
 {
    let value= Math.floor(Math.random()*13)+1
    if(value>10)
    {
        return 10;
    }
    else if(value === 1)
    {
        return 11
    }
    else{
        return value;
    }
 }

/*  let a=[1,2,3,"hi"]
for(let i=0;i<4;i++)
{
    console.log(a[i])
} */