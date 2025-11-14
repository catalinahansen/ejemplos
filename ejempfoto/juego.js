class Juego {
  constructor() {
    this.p = new Personaje();
    this.enemigos = [];
    this.cantEnemigos = 5;
    this.puntos;
    this.vidas;
    this.estado = 0; // 0 inicio, 1 jugando, 2 perdió, 3 ganó
  }

  actualizar() {
    if (this.estado == 0) {
      this.dibujarPantallaInicio();

    } else if (this.estado == 1) {
      // ---- FONDO ----
      image(imgFondo, 0, 0, width, height);

      this.evaluarColisiones();

      for (let i = 0; i < this.cantEnemigos; i++) {
        this.enemigos[i].actualizar();
      }

      this.p.actualizar();

      fill(255);
      stroke(0);
      textAlign(LEFT);
      text("PUNTOS " + this.puntos, 20, 20);
      textAlign(RIGHT);
      text("VIDAS " + this.vidas, width - 20, 20);

      if (this.puntos >= 2000) {
        this.estado = 3;
      }

    } else if (this.estado == 2) {
      this.dibujarPantallaPerdiste();

    } else if (this.estado == 3) {
      this.dibujarPantallaGanaste();
    }
  }

  iniciarJuego() {
    this.puntos = 0;
    this.vidas = 3;
    this.estado = 1;

    this.enemigos = [];
    for (let i = 0; i < this.cantEnemigos; i++) {
      this.enemigos[i] = new Enemigo();
    }
  }

  press() {
    if (this.estado == 0 || this.estado == 2 || this.estado == 3) {
      this.estado = 0;
      this.iniciarJuego();
    }
  }

  dibujarPantallaInicio() {
    background(0, 200, 0);
    fill(255);
    textAlign(CENTER, CENTER);
    text("CLIC PARA EMPEZAR", width/2, height/2);
  }

  dibujarPantallaPerdiste() {
    background(200, 0, 0);
    fill(255);
    textAlign(CENTER, CENTER);
    textSize(30);
    text("¡PERDISTE!", width/2, height/2 - 20);
    textSize(16);
    text("Clic para reiniciar", width/2, height/2 + 20);
  }

  dibujarPantallaGanaste() {
    background(0, 150, 255);
    fill(255);
    textAlign(CENTER, CENTER);
    textSize(30);
    text("¡GANASTE!", width/2, height/2 - 20);
    textSize(16);
    text("Clic para jugar otra vez", width/2, height/2 + 20);
  }

  evaluarColisiones() {
    for (let i = 0; i < this.cantEnemigos; i++) {
      let enemigo = this.enemigos[i];
      let d = dist(enemigo.x, enemigo.y, this.p.x, this.p.y);

      if (d < enemigo.tam/2 + this.p.tam/2) {

        if (enemigo.tipo === 0) {
          this.estado = 2; // pierde

        } else if (enemigo.tipo === 1) {
          this.puntos += 400;
          enemigo.reiniciarMovimiento();
        }
      }
    }
  }
}
