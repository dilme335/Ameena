const noBtn =
document.getElementById("noBtn");

const yesBtn =
document.getElementById("yesBtn");


window.addEventListener("load", () => {
    const music = document.getElementById("bgMusic");

    music.play().catch(() => {
        console.log("Autoplay blocked by browser");
    });
});




/* YES SIZE */

let yesScale = 1;

/* NO BUTTON */

if(noBtn){

function moveButton(){

const maxX =
window.innerWidth - 120;

const maxY =
window.innerHeight - 80;

const randomX =
Math.random() * maxX;

const randomY =
Math.random() * maxY;

noBtn.style.position =
"fixed";

noBtn.style.left =
randomX + "px";

noBtn.style.top =
randomY + "px";

let currentScale =
parseFloat(
noBtn.dataset.scale || 1
);

currentScale -= 0.1;

if(currentScale < 0.4){

currentScale = 0.4;

}

noBtn.dataset.scale =
currentScale;

noBtn.style.scale =
currentScale;

/* YES BIG */

yesScale += 0.1;

yesBtn.style.scale =
yesScale;

}

/* EVENTS */

noBtn.addEventListener(
"mouseover",
moveButton
);

noBtn.addEventListener(
"click",
moveButton
);

}

/* YES CLICK */

if(yesBtn){

yesBtn.addEventListener(
"click",
()=>{

/* SHOW LOVE TEXT */

document
.getElementById("final")
.classList.add("show");

/* BIG HEART BLAST */

for(let i=0;i<120;i++){

createHeart();

}

/* WAIT THEN GO VIDEO PAGE */

setTimeout(()=>{

window.location.href =
"video.html";

},2500);

}

);

}

/* HEARTS */

function createHeart(){

const heart =
document.createElement("div");

heart.classList.add("heart");

heart.innerHTML = "💖";

heart.style.left =
Math.random()*100+"vw";

heart.style.fontSize =
Math.random()*25+15+"px";

heart.style.animationDuration =
Math.random()*3+4+"s";

document.body.appendChild(
heart
);

setTimeout(()=>{

heart.remove();

},7000);

}

/* CONTINUOUS HEARTS */

setInterval(createHeart,300);

/* SAKURA */

function createSakura(){

const sakura =
document.createElement("div");

sakura.classList.add("sakura");

sakura.innerHTML = "🌸";

sakura.style.left =
Math.random()*100+"vw";

sakura.style.fontSize =
Math.random()*20+15+"px";

sakura.style.animationDuration =
Math.random()*5+5+"s";

document.body.appendChild(
sakura
);

setTimeout(()=>{

sakura.remove();

},10000);

}

setInterval(createSakura,500);

/* SPARKLE CURSOR */

document.addEventListener(
"mousemove",
(e)=>{

const sparkle =
document.createElement("div");

sparkle.innerHTML = "✨";

sparkle.style.position =
"absolute";

sparkle.style.left =
e.pageX+"px";

sparkle.style.top =
e.pageY+"px";

sparkle.style.fontSize =
"14px";

sparkle.style.pointerEvents =
"none";

sparkle.style.zIndex =
"999";

document.body.appendChild(
sparkle
);

setTimeout(()=>{

sparkle.remove();

},500);

});