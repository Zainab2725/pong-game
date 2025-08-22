
const gameboard = document.getElementById("game-board");
const scoreText = document.getElementById("score-board");
const ctx = gameboard.getContext("2d");
const resetBtn = document.getElementsByClassName("btn")[0];
const gameWidth = gameboard.width;
const gameHeight = gameboard.height;
const paddle1Color = "lightblue";
const paddle2Color = "red";
const paddleSpeed = 50;
const paddleBorder = "lightgrey";
const ballRadius = 12.5;
const ballColor = "yellow";
const ballborder = "black";
const background = "forestgreen";
let intervalId;
let ballSpeed = 1;
let ballX = gameWidth / 2;
let ballY = gameHeight / 2;
let ballXdirection = 0;
let ballYdirection = 0;
let player1Score = 0;
let player2Score = 0;
let paddle1 = {
  width: 25,
  height: 100,
  x: 0,
  y: 0,
};
let paddle2 = {
  width: 25,
  height: 100,
  x: gameWidth - 25,
  y: gameHeight - 100,
};
let winner=null;
let running =true;
window.addEventListener("keydown", changeDirection);
resetBtn.addEventListener("click", resetGame);

start();

function start() {
  if(running==true){
  createBall();
  nextTick();}
}
function nextTick() {
  if(running){
  intervalId = setTimeout(() => {
    clearBoard();
    drawPaddle();
    moveBall();
    drawBall(ballX,ballY)
    checkCollision()
    nextTick()
  },10);}
}
function drawPaddle() {
  ctx.strokeStyle = paddleBorder;
  ctx.fillStyle = paddle1Color;
  ctx.fillRect(paddle1.x, paddle1.y, paddle1.width, paddle1.height);
  ctx.strokeRect(paddle1.x, paddle1.y, paddle1.width, paddle1.height);
  ctx.fillStyle = paddle2Color;
  ctx.fillRect(paddle2.x, paddle2.y, paddle2.width, paddle2.height);
  ctx.strokeRect(paddle2.x, paddle2.y, paddle2.width, paddle2.height);
}
function clearBoard() {
  ctx.fillStyle = background;
  ctx.fillRect(0, 0, gameWidth, gameHeight);
}
function createBall() {
  ballSpeed=1.5;
  if(Math.round(Math.random())==1){
    ballXdirection=1
  }
  else{
    ballXdirection=-1
  }
  if(Math.round(Math.random())==1){
    ballYdirection=Math.random()*1
  }
  else{
    ballYdirection=Math.random()*-1
  }
  ballX=gameWidth/2;
  ballY=gameHeight/2;
  drawBall(ballX,ballY)
}
function moveBall() {
  ballX += (ballSpeed * ballXdirection)
  ballY += (ballSpeed * ballYdirection)
}
function drawBall(){
  ctx.fillStyle=ballColor;
  ctx.strokeStyle=paddleBorder;
  ctx.lineWidth=1;
  ctx.beginPath();
  ctx.arc(ballX,ballY,ballRadius,0,2*Math.PI)
  ctx.stroke()
  ctx.fill()
}
function checkCollision(){
  if(ballY<=0+ballRadius){
    ballYdirection*=-1
  }
  if(ballY>=gameHeight-ballRadius){
    ballYdirection*=-1
  }
  if(ballX<=0){
    player2Score++;
    updateScore()
    createBall();
    return
  }
  if(ballX>=gameWidth){
    player1Score++;
    updateScore()
    createBall();
    return
  }
  if(ballX<=(paddle1.x+paddle1.width+ballRadius)){
    if(ballY>paddle1.y&&ballY<paddle1.y+paddle1.height){
      ballX=(paddle1.x+paddle1.width)+ballRadius
      ballXdirection*=-1;
      ballSpeed+=0.5
    }
  }
  if(ballX>=(paddle2.x-ballRadius)){
    if(ballY>paddle2.y&&ballY<paddle2.y+paddle1.height){
      ballX=paddle2.x-ballRadius
      ballXdirection*=-1;
      ballSpeed+=0.5
    }
  }
}
function changeDirection(event) {
  const keyPressed = event.keyCode;

  const paddle1Up = 87;
  const paddle1Down = 83;
  const paddle2Up = 38;
  const paddle2Down = 40;
  switch (keyPressed) {
    case(paddle1Up):
    if(paddle1.y>0)
      paddle1.y -= paddleSpeed;
      break;
    case(paddle1Down):
    if(paddle1.y<gameHeight-paddle1.height)
      paddle1.y += paddleSpeed;
      break;
    case(paddle2Up):
    if(paddle2.y>0)
      paddle2.y -= paddleSpeed;
      break;
    case(paddle2Down):
    if(paddle2.y<gameHeight-paddle2.height)
      paddle2.y += paddleSpeed;
      break;
    
    
  }
}
function updateScore(){
  scoreText.textContent=`${player1Score}:${player2Score}`
  if(player1Score==5||player2Score==5){
    if(player1Score==5){
      winner='Player 1'
    }
    if(player2Score==5){
      winner='Player 2'
    }
    gameOver()
  }
}
function gameOver() {
  
  ctx.font = "30px  MV Boli";
  ctx.textAlign='center';
  ctx.fillStyle='white'
  ctx.fillText(`${winner} won game`,gameWidth/2,gameHeight/1.5)
  running=false;
}
function resetGame() {
   ballSpeed = 1;
   ballX = 0
 ballY = 0
   ballXdirection = 0;
   ballYdirection = 0;
   player1Score = 0;
   player2Score = 0;
   paddle1 = {
    width: 25,
    height: 100,
    x: 0,
    y: 0,
  };
   paddle2 = {
    width: 25,
    height: 100,
    x: gameWidth - 25,
    y: gameHeight - 100,
  };
  updateScore()
  clearInterval(intervalId)
  winner=null;
   running =true;
  start()
   
}
