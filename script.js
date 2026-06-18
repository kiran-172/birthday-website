const targetDate =
new Date("June 18, 2026 23:59:59").getTime();

setInterval(() => {

const now = new Date().getTime();

const distance = targetDate - now;

const days =
Math.floor(distance/(1000*60*60*24));

const hours =
Math.floor((distance%(1000*60*60*24))
/(1000*60*60));

const minutes =
Math.floor((distance%(1000*60*60))
/(1000*60));

const seconds =
Math.floor((distance%(1000*60))/1000);

document.getElementById("days").innerHTML=days;
document.getElementById("hours").innerHTML=hours;
document.getElementById("minutes").innerHTML=minutes;
document.getElementById("seconds").innerHTML=seconds;

},1000);

function openGift(){

document.getElementById("surprise")
.style.display="block";

document.getElementById("music")
.play();

launchFireworks();
}

const canvas =
document.getElementById("fireworks");

const ctx =
canvas.getContext("2d");

canvas.width=window.innerWidth;
canvas.height=window.innerHeight;

function launchFireworks(){

for(let i=0;i<100;i++){

let x=Math.random()*canvas.width;
let y=Math.random()*canvas.height;

ctx.beginPath();

ctx.arc(
x,
y,
3,
0,
Math.PI*2
);

ctx.fillStyle=
`hsl(${Math.random()*360},
100%,
50%)`;

ctx.fill();

}
}

window.addEventListener(
'resize',
()=>{
canvas.width=window.innerWidth;
canvas.height=window.innerHeight;
}
);