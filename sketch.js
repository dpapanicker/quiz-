var canvas, backgroundImage;

var gameState = 0;
var contestantCount;
var allContestants;
var answer;
var database;
//https://console.firebase.google.com/project/quizgame-8a2aa/database/quizgame-8a2aa-default-rtdb/data
//In the database make key as contestantCount:0 and gameState:0 only. Rest ie contestants will be added through the game.

var question, contestant, quiz;


function setup(){
  canvas = createCanvas(850,400);
  database = firebase.database();
  quiz = new Quiz();
  quiz.getState();
  quiz.start();
}


function draw(){
  background("pink");
  if(contestantCount === 2){
    //to update the state in 
    quiz.update(1);
  }
  if(gameState === 1){
    clear();
    quiz.play();
  }
}
