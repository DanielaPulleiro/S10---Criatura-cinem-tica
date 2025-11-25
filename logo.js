// Variables del logo
let x, y;
let vx, vy;

// Tamaños generales
let logoW = 110;
let logoH = 110;

// Paleta fija del logo
let palette = [];
let paletteIndex = 0;
let c;

// Tipos de figura: corazón → estrella → flor
let formas = ["corazon", "estrella", "flor"];
let formaIndex = 0;

// Variables de la barra central
let barX;
let barW = 40;
let barH;

// OPACIDAD DE LA BARRA
let barOpacity = 255;
let barOpacityIncreasing = false;

// Canvas
let canvas;

function setup() {
  canvas = createCanvas(windowWidth, 450);
  canvas.parent("canvas");

  frameRate(60);

  palette = [
    color(255, 0, 0),
    color(255, 110, 170),
    color(190, 80, 255),
    color(255, 240, 0)
  ];

  c = palette[paletteIndex];

  x = width / 4;
  y = height / 2;

  vx = 3;
  vy = 2;

  barX = width / 2;
  barH = height * 0.4;

  rectMode(CENTER);
  textAlign(CENTER, CENTER);
}

function draw() {
  background(180, 255, 200);

  // --- MOVIMIENTO ---
  x += vx;
  y += vy;

  // Colisión horizontales
  if (x > width - logoW/2 || x < logoW/2) {
    vx = -vx;
    cambiarFigura();
    cambiarColorFigura();
  }

  // Colisión verticales
  if (y > height - logoH/2 || y < logoH/2) {
    vy = -vy;
    cambiarFigura();
    cambiarColorFigura();
  }

  // --- BARRA CENTRAL ---
  noStroke();
  fill(0, 130, 0, barOpacity);
  rect(barX, height / 2, barW, barH, 10);

  // Colisión con barra
  let arribaBarra = height/2 - barH/2;
  let abajoBarra  = height/2 + barH/2;
  let izquierdaBarra = barX - barW/2;
  let derechaBarra   = barX + barW/2;

  let dentroVertical = y + logoH/2 > arribaBarra && y - logoH/2 < abajoBarra;
  let dentroHorizontal = x + logoW/2 > izquierdaBarra && x - logoW/2 < derechaBarra;

  if (dentroVertical && dentroHorizontal) {
    vx = -vx;
    cambiarFigura();
    cambiarColorFigura();
    ajustarOpacidadBarra();   // 🔥 OPACIDAD ANIMADA
  }

  // --- DIBUJO DEL LOGO ---
  noStroke();
  fill(c);

  push();
  translate(x, y);
  drawFigura(formas[formaIndex]);
  pop();

  // --- TEXTO CENTRADO ---
  let safeOffset = obtenerAlturaSegura(formas[formaIndex]);
  fill(color(random(255), random(255), random(255)));
  textSize(22);
  text("dispull", x, y + safeOffset);
}


// --------------------------------------------------
// OPACIDAD DE LA BARRA: SUBE Y BAJA AUTOMÁTICAMENTE
function ajustarOpacidadBarra() {
  if (barOpacityIncreasing) {
    barOpacity += 25;
    if (barOpacity >= 255) {
      barOpacity = 255;
      barOpacityIncreasing = false;
    }
  } else {
    barOpacity -= 25;
    if (barOpacity <= 40) {
      barOpacity = 40;
      barOpacityIncreasing = true;
    }
  }
}


// --------------------------------------------------
// CAMBIAR FIGURA
function cambiarFigura() {
  formaIndex = (formaIndex + 1) % formas.length;
}

// CAMBIAR COLOR (paleta fija)
function cambiarColorFigura() {
  paletteIndex = (paletteIndex + 1) % palette.length;
  c = palette[paletteIndex];
}


// --------------------------------------------------
// ALTURA SEGURA PARA CENTRAR TEXTO
function obtenerAlturaSegura(tipo) {
  if (tipo === "corazon") return 10;
  if (tipo === "estrella") return 5;
  if (tipo === "flor") return 0;
  return 0;
}


// --------------------------------------------------
// FIGURAS
function drawFigura(tipo) {
  if (tipo === "corazon") drawCorazon();
  else if (tipo === "estrella") drawEstrella(0, 0, 28, 55, 5);
  else if (tipo === "flor") drawFlor();
}

function drawCorazon() {
  beginShape();
  vertex(0, -30);
  bezierVertex(30, -60, 90, -10, 0, 70);
  bezierVertex(-90, -10, -30, -60, 0, -30);
  endShape(CLOSE);
}

function drawEstrella(x, y, r1, r2, puntos) {
  let ang = TWO_PI / puntos;
  let mitad = ang / 2;

  beginShape();
  for (let a = 0; a < TWO_PI; a += ang) {
    let sx = x + cos(a) * r2;
    let sy = y + sin(a) * r2;
    vertex(sx, sy);

    sx = x + cos(a + mitad) * r1;
    sy = y + sin(a + mitad) * r1;
    vertex(sx, sy);
  }
  endShape(CLOSE);
}

function drawFlor() {
  for (let i = 0; i < 8; i++) {
    push();
    rotate((TWO_PI / 8) * i);
    ellipse(0, 40, 40, 70);
    pop();
  }
  ellipse(0, 0, 60, 60);
}
