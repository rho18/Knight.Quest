const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

canvas.width = innerWidth;
canvas.height = innerHeight;

document.body.addEventListener("touchstart", () => {
  document.getElementById("bgm").play();
}, { once:true });

let gravity = 0.6;
let ground = 320;

let knight = { x:100, y:ground, w:40, h:60, hp:100, vy:0, jumping:false };

let enemies = [
  { x:500, y:ground, hp:60 },
  { x:800, y:ground, hp:60 }
];

let princess = { x:1200, y:280 };

let kiss = false;

let bg1 = 0;
let bg2 = 0;

function drawForest() {
  bg1 -= 0.2;
  bg2 -= 0.5;

  ctx.fillStyle = "#0a2a0a";
  ctx.fillRect(bg1,0,canvas.width,canvas.height);
  ctx.fillRect(bg1+canvas.width,0,canvas.width,canvas.height);

  ctx.fillStyle = "#145214";
  ctx.fillRect(bg2,0,canvas.width,canvas.height);
  ctx.fillRect(bg2+canvas.width,0,canvas.width,canvas.height);

  if(bg1 <= -canvas.width) bg1 = 0;
  if(bg2 <= -canvas.width) bg2 = 0;
}

function drawKnight() {
  ctx.fillStyle = "#3b2f2f"; // dark skin
  ctx.fillRect(knight.x, knight.y, knight.w, knight.h);

  ctx.fillStyle = "black"; // armor
  ctx.fillRect(knight.x, knight.y, knight.w, 20);
}

function drawEnemy(e) {
  ctx.fillStyle = "orange";
  ctx.fillRect(e.x, e.y, 40, 60);
}

function drawPrincess() {
  ctx.fillStyle = "#3b2f2f";
  ctx.beginPath();
  ctx.arc(princess.x, princess.y, 15, 0, Math.PI*2);
  ctx.fill();

  ctx.fillStyle = "blue";
  ctx.fillRect(princess.x-15, princess.y, 30, 50);
}

function drawHealth() {
  ctx.fillStyle = "red";
  ctx.fillRect(20,20,200,20);

  ctx.fillStyle = "lime";
  ctx.fillRect(20,20,2*knight.hp,20);
}

function moveLeft(){ knight.x -= 20; }
function moveRight(){ knight.x += 20; }

function jump(){
  if(!knight.jumping){
    knight.vy = -12;
    knight.jumping = true;
  }
}

function attack(){
  enemies.forEach(e=>{
    if(Math.abs(knight.x - e.x) < 60){
      e.hp -= 20;
    }
  });
}

function enemyAI() {
  enemies.forEach(e=>{
    if(e.hp > 0){
      if(e.x > knight.x) e.x -= 1;
      else e.x += 1;

      if(Math.abs(e.x - knight.x) < 40){
        knight.hp -= 0.1;
      }
    }
  });
}

function physics(){
  knight.y += knight.vy;
  knight.vy += gravity;

  if(knight.y >= ground){
    knight.y = ground;
    knight.jumping = false;
  }
}

function checkWin(){
  if(knight.x > 1150 && enemies.every(e=>e.hp<=0)){
    kiss = true;
  }
}

function drawKissScene(){
  ctx.fillStyle="pink";
  ctx.font="40px sans-serif";
  ctx.fillText("💖", princess.x-20, princess.y-20);
  ctx.fillText("Happily Ever After", 350,100);
}

function gameLoop(){
  ctx.clearRect(0,0,canvas.width,canvas.height);

  drawForest();
  drawKnight();
  drawHealth();

  enemies.forEach(e=>{ if(e.hp>0) drawEnemy(e); });

  drawPrincess();

  physics();
  enemyAI();
  checkWin();

  if(kiss) drawKissScene();

  requestAnimationFrame(gameLoop);
}

gameLoop();
