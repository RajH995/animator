// Sketch mode's drawing pad: records pointer strokes on <canvas id="sketch-canvas">
// in world coordinates (-500..500, y down) with the time of each point, and
// draws the ink live. Listeners live on window and look the canvas up by id, so
// they keep working if Lustre replaces the element.

import { toList } from "./gleam.mjs";

let strokes = []; // each stroke: [[x, y, ms since the sketch began], ...]
let current = null; // the stroke being drawn, while the pointer is down
let startTime = null;
let installed = false;

const sketchCanvas = () => document.getElementById("sketch-canvas");

export function startSketch() {
  strokes = [];
  current = null;
  startTime = null;
  if (!installed) {
    install();
    installed = true;
  }
  requestAnimationFrame(redraw);
}

export function clearSketch() {
  strokes = [];
  current = null;
  startTime = null;
  redraw();
}

// The strokes so far, as a Gleam List(List(#(Float, Float, Float))).
export function sketchStrokes() {
  return toList(strokes.map((s) => toList(s.map(([x, y, t]) => [x, y, t]))));
}

function toWorld(el, e) {
  const r = el.getBoundingClientRect();
  return [
    ((e.clientX - r.left) / r.width) * 1000 - 500,
    ((e.clientY - r.top) / r.height) * 1000 - 500,
  ];
}

function install() {
  window.addEventListener("pointerdown", (e) => {
    const el = sketchCanvas();
    if (!el || e.target !== el) return;
    e.preventDefault();
    const now = performance.now();
    if (startTime === null) startTime = now;
    current = [[...toWorld(el, e), now - startTime]];
    strokes.push(current);
    redraw();
  });
  window.addEventListener("pointermove", (e) => {
    if (!current) return;
    const el = sketchCanvas();
    if (!el) {
      current = null;
      return;
    }
    current.push([...toWorld(el, e), performance.now() - startTime]);
    redraw();
  });
  const end = () => {
    current = null;
  };
  window.addEventListener("pointerup", end);
  window.addEventListener("pointercancel", end);
}

function redraw() {
  const el = sketchCanvas();
  if (!el) return;
  const dpr = window.devicePixelRatio || 1;
  const w = Math.round(el.clientWidth * dpr);
  const h = Math.round(el.clientHeight * dpr);
  if (w > 0 && h > 0 && (el.width !== w || el.height !== h)) {
    el.width = w;
    el.height = h;
  }
  const ctx = el.getContext("2d");
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, el.width, el.height);
  ctx.setTransform(el.width / 1000, 0, 0, el.height / 1000, el.width / 2, el.height / 2);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.lineWidth = 5;
  ctx.strokeStyle = "#ffffff";
  ctx.shadowColor = "#ff6ad5";
  ctx.shadowBlur = Math.max(6, el.width / 100);
  for (const s of strokes) {
    ctx.beginPath();
    ctx.moveTo(s[0][0], s[0][1]);
    for (const [x, y] of s) ctx.lineTo(x, y);
    if (s.length === 1) ctx.lineTo(s[0][0] + 0.01, s[0][1]);
    ctx.stroke();
  }
}
