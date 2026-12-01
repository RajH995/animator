//# sourceMappingURL=geometry.mjs.map
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import { sin, cos } from "./geometry_ffi.mjs";
import {
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  remainderInt,
  divideFloat,
  divideInt,
} from "./gleam.mjs";
import * as $shape from "./shape.mjs";
import {
  Arc,
  Circle,
  Curve,
  Line,
  Move,
  Point,
  Polygon,
  Rotate,
  Scale,
  Spiro,
  Stroke,
  Tint,
} from "./shape.mjs";

export { cos, sin };

const pi = 3.141592653589793;

/**
 * How many segments a full circle (or one loop of a spirograph) is split into.
 * 
 * @ignore
 */
const segments_per_turn = 96;

/**
 * The most points a single spirograph may have, so that one huge shape can't
 * slow the renderer down.
 * 
 * @ignore
 */
const max_spiro_points = 4000;

export function radians(degrees) {
  return ((degrees * pi)) / 180.0;
}

/**
 * p turned by degrees around center (clockwise on screen, where y grows down).
 */
export function rotate_point(p, center, degrees) {
  let a = radians(degrees);
  let dx = p.x - center.x;
  let dy = p.y - center.y;
  return new Point(
    (center.x + (dx * cos(a))) - (dy * sin(a)),
    (center.y + (dx * sin(a))) + (dy * cos(a)),
  );
}

function sample_from(loop$i, loop$n, loop$f, loop$acc) {
  while (true) {
    let i = loop$i;
    let n = loop$n;
    let f = loop$f;
    let acc = loop$acc;
    let $ = i < 0;
    if ($) {
      return acc;
    } else {
      loop$i = i - 1;
      loop$n = n;
      loop$f = f;
      loop$acc = listPrepend(
        f(divideFloat($int.to_float(i), $int.to_float(n))),
        acc,
      );
    }
  }
}

function sample(n, f) {
  return sample_from(n, n, f, $List$Empty$const);
}

function gcd(loop$a, loop$b) {
  while (true) {
    let a = loop$a;
    let b = loop$b;
    if (b === 0) {
      return $int.max(a, 1);
    } else {
      loop$a = b;
      loop$b = remainderInt(a, b);
    }
  }
}

function point_at(center, radius, degrees) {
  let a = radians(degrees);
  return new Point(center.x + (radius * cos(a)), center.y + (radius * sin(a)));
}

function arc_points(center, radius, from, to) {
  let sweep = to - from;
  let n = $int.max(
    1,
    $float.round(
      ($float.absolute_value(sweep) / 360.0) * $int.to_float(segments_per_turn),
    ),
  );
  return sample(
    n,
    (t) => { return point_at(center, radius, from + (sweep * t)); },
  );
}

function spiro_points(center, outer, inner, pen) {
  let r_outer = $float.round(outer);
  let r_inner = $float.round(inner);
  let $ = r_inner === 0;
  if ($) {
    return arc_points(center, $float.absolute_value(outer - pen), 0.0, 360.0);
  } else {
    let loops = divideInt(
      $int.absolute_value(r_inner),
      gcd($int.absolute_value(r_outer), $int.absolute_value(r_inner))
    );
    let n = $int.min(max_spiro_points, $int.max(1, loops) * segments_per_turn);
    let total = 360.0 * $int.to_float($int.max(1, loops));
    let diff = outer - inner;
    return sample(
      n,
      (t) => {
        let theta = radians(total * t);
        let phi = (divideFloat(diff, inner)) * theta;
        return new Point(
          (center.x + (diff * cos(theta))) + (pen * cos(phi)),
          (center.y + (diff * sin(theta))) - (pen * sin(phi)),
        );
      },
    );
  }
}

function curve_points(start, control, end) {
  return sample(
    48,
    (t) => {
      let u = 1.0 - t;
      let a = u * u;
      let b = (2.0 * u) * t;
      let c = t * t;
      return new Point(
        ((a * start.x) + (b * control.x)) + (c * end.x),
        ((a * start.y) + (b * control.y)) + (c * end.y),
      );
    },
  );
}

/**
 * The points a shape is traced through, in order.
 */
export function points(loop$shape) {
  while (true) {
    let shape = loop$shape;
    if (shape instanceof Line) {
      let a = shape.start;
      let b = shape.end;
      return listPrepend(a, listPrepend(b, $List$Empty$const));
    } else if (shape instanceof Circle) {
      let center = shape.center;
      let radius = shape.radius;
      return arc_points(center, radius, 0.0, 360.0);
    } else if (shape instanceof Arc) {
      let center = shape.center;
      let radius = shape.radius;
      let from = shape.start_angle;
      let to = shape.end_angle;
      return arc_points(center, radius, from, to);
    } else if (shape instanceof Curve) {
      let start = shape.start;
      let control = shape.control;
      let end = shape.end;
      return curve_points(start, control, end);
    } else if (shape instanceof Polygon) {
      let $ = shape.points;
      if ($ instanceof $Empty) {
        return $List$Empty$const;
      } else {
        let corners = $;
        let first = $.head;
        return $list.append(corners, listPrepend(first, $List$Empty$const));
      }
    } else if (shape instanceof Spiro) {
      let center = shape.center;
      let outer = shape.outer;
      let inner = shape.inner;
      let pen = shape.pen;
      return spiro_points(center, outer, inner, pen);
    } else if (shape instanceof Tint) {
      let inner = shape.shape;
      loop$shape = inner;
    } else if (shape instanceof Stroke) {
      let ps = shape.points;
      return ps;
    } else if (shape instanceof Rotate) {
      let inner = shape.shape;
      let center = shape.center;
      let degrees = shape.degrees;
      return $list.map(
        points(inner),
        (_capture) => { return rotate_point(_capture, center, degrees); },
      );
    } else if (shape instanceof Scale) {
      let inner = shape.shape;
      let c = shape.center;
      let x_percent = shape.x_percent;
      let y_percent = shape.y_percent;
      return $list.map(
        points(inner),
        (p) => {
          return new Point(
            c.x + ((((p.x - c.x) * x_percent)) / 100.0),
            c.y + ((((p.y - c.y) * y_percent)) / 100.0),
          );
        },
      );
    } else {
      let inner = shape.shape;
      let dx = shape.dx;
      let dy = shape.dy;
      return $list.map(
        points(inner),
        (p) => { return new Point(p.x + dx, p.y + dy); },
      );
    }
  }
}

/**
 * A bright color at the given angle on the color wheel (0 red, 120 green,
 * 240 blue), wrapping around past 360 in either direction.
 */
export function hue_color(hue) {
  let h = $float.round(hue) % 360;
  let _block;
  let $ = h < 0;
  if ($) {
    _block = h + 360;
  } else {
    _block = h;
  }
  let h$1 = _block;
  return ("hsl(" + $int.to_string(h$1)) + ", 85%, 65%)";
}

/**
 * The color a shape asks for, or default when it doesn't choose one. The
 * outermost Tint wins.
 */
export function color(loop$shape, loop$default) {
  while (true) {
    let shape = loop$shape;
    let default$ = loop$default;
    if (shape instanceof Tint) {
      let hue = shape.hue;
      return hue_color(hue);
    } else if (shape instanceof Rotate) {
      let inner = shape.shape;
      loop$shape = inner;
      loop$default = default$;
    } else if (shape instanceof Scale) {
      let inner = shape.shape;
      loop$shape = inner;
      loop$default = default$;
    } else if (shape instanceof Move) {
      let inner = shape.shape;
      loop$shape = inner;
      loop$default = default$;
    } else {
      return default$;
    }
  }
}
