let level = 1;
let speed = 100; 

const levelText = document.querySelector("#level");

let timer = setInterval(() => {

    levelText.innerHTML = level + " LVL";

    if(level <= 20){
        levelText.style.color = "black";
    }else if(level <= 40){
        levelText.style.color = "blue";
    }else if(level <= 60){
        levelText.style.color = "green";
    }else if(level <= 80){
        levelText.style.color = "orange";
    }else{
        levelText.style.color = "black";
    }

    level++;

    if(level > 100){
        clearInterval(timer); 
    }

}, speed);