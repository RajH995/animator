//# sourceMappingURL=render.mjs.map
import {
  setDrawing as set_drawing,
  setSpeed as set_speed,
  setGlow as set_glow,
  resetClock as reset_clock,
} from "./canvas.mjs";
import * as $geometry from "./geometry.mjs";
import { CustomType as $CustomType } from "./gleam.mjs";
import * as $shape from "./shape.mjs";

export { reset_clock, set_drawing, set_glow, set_speed };

export class RenderPath extends $CustomType {
  constructor(points, thickness, color, start, end) {
    super();
    this.points = points;
    this.thickness = thickness;
    this.color = color;
    this.start = start;
    this.end = end;
  }
}
export const RenderPath$RenderPath = (points, thickness, color, start, end) =>
  new RenderPath(points, thickness, color, start, end);
export const RenderPath$isRenderPath = (value) => value instanceof RenderPath;
export const RenderPath$RenderPath$points = (value) => value.points;
export const RenderPath$RenderPath$0 = (value) => value.points;
export const RenderPath$RenderPath$thickness = (value) => value.thickness;
export const RenderPath$RenderPath$1 = (value) => value.thickness;
export const RenderPath$RenderPath$color = (value) => value.color;
export const RenderPath$RenderPath$2 = (value) => value.color;
export const RenderPath$RenderPath$start = (value) => value.start;
export const RenderPath$RenderPath$3 = (value) => value.start;
export const RenderPath$RenderPath$end = (value) => value.end;
export const RenderPath$RenderPath$4 = (value) => value.end;

/**
 * The RenderPath for path, drawn in color unless its shape chooses its own
 * (with Tint).
 */
export function render_path(path, color) {
  return new RenderPath(
    $geometry.points(path.shape),
    path.thickness,
    $geometry.color(path.shape, color),
    path.start,
    path.end,
  );
}
