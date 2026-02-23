/*
Top-Down Camera + Motion Trail
Move: WASD / Arrows
Zoom: Q/E
*/

let player = { x: 300, y: 300, s: 3 };
let cam = { zoom: 1 };
let targetZoom = 1;
let trail = []; // store past positions
const MAX_TRAIL = 20; // how many trail segments to keep

// World size
const WORLD_W = 2400;
const WORLD_H = 1600;

// Canvas size
const VIEW_W = 800;
const VIEW_H = 480;

// Smooth light direction
let lightDir = { x: 0, y: -1 }; // starts pointing up

function setup() {
  createCanvas(VIEW_W, VIEW_H);
  textFont("sans-serif");
  textSize(14);
  noStroke();
}

function draw() {
  background(30);

  // --------- 1) Player Movement ----------
  const dx =
    (keyIsDown(RIGHT_ARROW) || keyIsDown(68) ? 1 : 0) -
    (keyIsDown(LEFT_ARROW) || keyIsDown(65) ? 1 : 0);
  const dy =
    (keyIsDown(DOWN_ARROW) || keyIsDown(83) ? 1 : 0) -
    (keyIsDown(UP_ARROW) || keyIsDown(87) ? 1 : 0);

  const len = max(1, abs(dx) + abs(dy));
  player.x += (dx / len) * player.s;
  player.y += (dy / len) * player.s;

  // --------- 1b) Update Trail ----------
  trail.push({ x: player.x, y: player.y });
  if (trail.length > MAX_TRAIL) trail.shift(); // remove oldest

  // --------- 2) Smooth Zoom ----------
  if (keyIsDown(81))
    targetZoom = 0.5; // Q
  else if (keyIsDown(69))
    targetZoom = 1.8; // E
  else targetZoom = 1;

  cam.zoom = lerp(cam.zoom, targetZoom, 0.08);
  cam.zoom = constrain(cam.zoom, 0.3, 2);

  // --------- 3) Update Smooth Light Direction ----------
  if (dx !== 0 || dy !== 0) {
    let targetX = dx / len;
    let targetY = dy / len;
    lightDir.x = lerp(lightDir.x, targetX, 0.15);
    lightDir.y = lerp(lightDir.y, targetY, 0.15);
    let mag = sqrt(lightDir.x * lightDir.x + lightDir.y * lightDir.y);
    lightDir.x /= mag;
    lightDir.y /= mag;
  }

  // --------- 4) Camera Transform ----------
  push();
  translate(width / 2, height / 2);
  scale(cam.zoom);
  translate(-player.x, -player.y);

  // --------- 5) Draw World ----------
  noStroke();
  fill(50);
  rect(0, 0, WORLD_W, WORLD_H);

  // Grid
  stroke(80);
  for (let x = 0; x <= WORLD_W; x += 160) line(x, 0, x, WORLD_H);
  for (let y = 0; y <= WORLD_H; y += 160) line(0, y, WORLD_W, y);

  // Obstacles
  noStroke();
  fill(170, 190, 210);
  for (let i = 0; i < 30; i++) {
    const x = (i * 280) % WORLD_W;
    const y = (i * 180) % WORLD_H;
    rect(x + 40, y + 40, 80, 80, 10);
  }

  noStroke();
  fill(130, 300, 210);
  for (let i = 0; i < 20; i++) {
    const x = (i * 210) % WORLD_W;
    const y = (i * 180) % WORLD_H;
    rect(x + 20, y + 160, 80, 80, 10);
  }

  noStroke();
  fill(30, 320, 300, 80);
  for (let i = 0; i < 20; i++) {
    const x = (i * 100) % WORLD_W;
    const y = (i * 260) % WORLD_H;
    rect(x + 90, y - 90, 40, 40, 10);
  }
  // --------- 6) Draw Trail ----------
  for (let i = 0; i < trail.length; i++) {
    let t = i / trail.length; // 0 = oldest, 1 = newest
    fill(50, 110, 255, t * 120); // more transparent for older positions
    let size = lerp(12, 24, t); // optional: make newest bigger
    let px = trail[i].x;
    let py = trail[i].y;
    rect(px - size / 2, py - size / 2, size, size, 5);
  }

  // --------- 7) Draw Spotlight ----------
  push();
  translate(player.x, player.y);
  let angle = atan2(lightDir.y, lightDir.x);
  rotate(angle);
  noStroke();
  fill(255, 255, 200, 120);
  let lightLength = 250;
  let lightWidth = 120;
  triangle(-lightWidth / 2, 0, lightWidth / 2, 0, lightLength, 0);
  pop();

  // --------- 8) Draw Player ----------
  fill(50, 110, 255);
  rect(player.x - 12, player.y - 12, 24, 24, 5);

  pop(); // end camera transform

  // --------- 9) HUD ----------
  fill(255);
  noStroke();
  text("Move: WASD / Arrows   Zoom: Q/E", 12, 20);
  text(
    `Player: ${player.x | 0}, ${player.y | 0}   Zoom: ${cam.zoom.toFixed(2)}`,
    12,
    40,
  );
}
