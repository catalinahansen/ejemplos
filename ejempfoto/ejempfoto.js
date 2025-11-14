let juego;
let imgFondo;
let imgPersonaje;
let imgEnemigoMalo;
let imgEnemigoBueno;

function preload() {
  imgFondo = loadImage("fondo.jpg");
  imgPersonaje = loadImage("personaje.jpg");
  imgEnemigoMalo = loadImage("enemigoMalo.jpg");  
  imgEnemigoBueno = loadImage("enemigoBueno.jpg"); 

}

function setup() {
  createCanvas(400, 400);
  juego = new Juego();
  noCursor();
}

function draw() {
  juego.actualizar();
  miCursor();
}

function mousePressed() {
  juego.press();
}

function miCursor() {
  push();
  stroke(0, 255, 0);
  translate(mouseX, mouseY);
  rotate(sin(frameCount*0.05)*TWO_PI);
  line(-20, 0, 20, 0);
  line(0, -20, 0, 20);
  pop();
}
