import { db } from "./firebase-config.js";
import { ref, set, onValue } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-database.js";

// Spieler-ID zufällig
const playerId = 'player_' + Math.floor(Math.random()*10000);

// Player Daten
let playerData = { x:400, y:300, hp:100 };

// Canvas
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// Startscreen
const startScreen = document.getElementById("startScreen");
document.getElementById("btnPlay").addEventListener("click", ()=>{ startScreen.style.display='none'; });

// Joysticks
let joystickLeft = {x:0, y:0, active:false};
const left = document.getElementById("joystickLeft");
const innerLeft = left.querySelector(".joystickInner");

left.addEventListener("touchstart", e=>{ joystickLeft.active=true; });
left.addEventListener("touchend", e=>{ joystickLeft.active=false; innerLeft.style.transform='translate(0,0)'; joystickLeft.x=0; joystickLeft.y=0; });
left.addEventListener("touchmove", e=>{
  if(!joystickLeft.active) return;
  const rect = left.getBoundingClientRect();
  const t = e.touches[0];
  joystickLeft.x = t.clientX - rect.left - 60;
  joystickLeft.y = t.clientY - rect.top - 60;
  innerLeft.style.transform = `translate(${joystickLeft.x}px,${joystickLeft.y}px)`;
});

// Movement Update
function updatePlayer(){
  playerData.x += joystickLeft.x*0.1;
  playerData.y += joystickLeft.y*0.1;
  playerData.x = Math.max(0, Math.min(canvas.width, playerData.x));
  playerData.y = Math.max(0, Math.min(canvas.height, playerData.y));

  set(ref(db, 'players/'+playerId), playerData);
}

// Draw
function draw(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  // Eigener Spieler
  ctx.fillStyle='blue';
  ctx.beginPath();
  ctx.arc(playerData.x, playerData.y, 20,0,Math.PI*2);
  ctx.fill();

  // Andere Spieler
  onValue(ref(db,'players'), snapshot=>{
    const players = snapshot.val();
    for(let id in players){
      if(id===playerId) continue;
      const p = players[id];
      ctx.fillStyle='red';
      ctx.beginPath();
      ctx.arc(p.x,p.y,20,0,Math.PI*2);
      ctx.fill();
    }
  });
}

// Auto-Shoot (nur Animation, Damage kann noch implementiert werden)
function autoShoot(){
  // Hier kannst du Gegner in Reichweite checken und HP reduzieren
}

// Game Loop
function gameLoop(){
  updatePlayer();
  draw();
  autoShoot();
  requestAnimationFrame(gameLoop);
}

gameLoop();
