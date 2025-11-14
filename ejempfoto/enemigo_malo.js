class Enemigo {
  constructor() {
    this.tam = 50;
    this.velX = 5;
    this.reiniciarMovimiento();
  }

  actualizar() {
    this.mover();
    this.dibujar();
  }

  mover() {
    this.x += this.velX;
    if (this.x > width + this.tam) {
      this.reiniciarMovimiento();
    }
  }

  dibujar() {
    imageMode(CENTER);

    if (this.tipo == 0) {
      image(imgEnemigoMalo, this.x, this.y, this.tam, this.tam);
    } else {
      image(imgEnemigoBueno, this.x, this.y, this.tam, this.tam);
    }
  }

  reiniciarMovimiento() {
    this.tipo = random(100) > 80 ? 1 : 0;
    this.x = random(-width, -this.tam);
    this.y = random(this.tam, height - this.tam);
  }
}
