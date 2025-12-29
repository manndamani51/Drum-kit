function playsound(key){
    switch(key){
        case "w":
            new Audio('sounds/tom-1.mp3').play();
            break;
        case "a":
            new Audio('sounds/tom-2.mp3').play();
            break;
        case "s":
            new Audio('sounds/tom-3.mp3').play();
            break;
        case "d":
            new Audio('sounds/tom-4.mp3').play();
            break;
        case "j":
            new Audio('sounds/snare.mp3').play();
            break;
        case "k":
            new Audio('sounds/crash.mp3').play();
            break;
        case "l":
            new Audio('sounds/kick-bass.mp3').play();
            break;
    }
}

let buttons = document.querySelectorAll('.drum');
for(let i=0;i<buttons.length;i++){
    buttons[i].addEventListener("click",function(){
        buttoninnerhtml = this.innerHTML;
        playsound(buttoninnerhtml);
        buttonanimation(buttoninnerhtml);
    })
}

document.addEventListener("keydown",function(event){
    playsound(event.key);
    buttonanimation(event.key);
})

function buttonanimation(currentkey){
    let activebutton = document.querySelector("." + currentkey);
    activebutton.classList.add('pressed');
    setTimeout(function(){
        activebutton.classList.remove('pressed');
    },100);
} 