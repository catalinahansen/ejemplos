class Personaje {
  constructor() {
    this.x = width / 2;
    this.y = width / 2;
    this.tam = 40; // tamaño para la imagen
    this.vel = 5;
  }

  actualizar() {
    this.x += constrain((mouseX - this.x), -this.vel, this.vel);
    this.y += constrain((mouseY - this.y), -this.vel, this.vel);
    this.dibujar();
  }

  dibujar() {
    imageMode(CENTER);
    image(imgPersonaje, this.x, this.y, this.tam, this.tam);
  }
}
