//# sourceMappingURL=sketch.mjs.map
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $string from "../gleam_stdlib/gleam/string.mjs";
import {
  Ok,
  Error,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  makeError,
  divideFloat,
  isEqual,
} from "./gleam.mjs";
import { startSketch as start, clearSketch as clear, sketchStrokes as strokes } from "./sketch_ffi.mjs";

export { clear, start, strokes };

const FILEPATH = "src/sketch.gleam";

export class TimedStroke extends $CustomType {
  constructor(points, start, end) {
    super();
    this.points = points;
    this.start = start;
    this.end = end;
  }
}
export const TimedStroke$TimedStroke = (points, start, end) =>
  new TimedStroke(points, start, end);
export const TimedStroke$isTimedStroke = (value) =>
  value instanceof TimedStroke;
export const TimedStroke$TimedStroke$points = (value) => value.points;
export const TimedStroke$TimedStroke$0 = (value) => value.points;
export const TimedStroke$TimedStroke$start = (value) => value.start;
export const TimedStroke$TimedStroke$1 = (value) => value.start;
export const TimedStroke$TimedStroke$end = (value) => value.end;
export const TimedStroke$TimedStroke$2 = (value) => value.end;

const points_per_line = 5;

/**
 * How far (in world units) a point may stray from a straight run before the
 * simplifier keeps it.
 * 
 * @ignore
 */
const tolerance = 2.5;

/**
 * The longest pause between strokes that playback keeps, in milliseconds.
 * 
 * @ignore
 */
const max_gap_ms = 500.0;

function path_source(stroke) {
  let _block;
  let _pipe = stroke.points;
  let _pipe$1 = $list.map(
    _pipe,
    (p) => {
      return ((("Point(" + $int.to_string(p[0])) + ", ") + $int.to_string(p[1])) + ")";
    },
  );
  let _pipe$2 = $list.sized_chunk(_pipe$1, points_per_line);
  _block = $list.map(
    _pipe$2,
    (chunk) => { return ("        " + $string.join(chunk, ", ")) + ",\n"; },
  );
  let lines = _block;
  return ((((("    Path(\n      Stroke([\n" + $string.concat(lines)) + "      ]),\n      ") + $int.to_string(
    stroke.start,
  )) + ", ") + $int.to_string(stroke.end)) + ", 4,\n    ),\n";
}

function source(strokes) {
  return ("fn draw(shape_slider: Int) -> List(Path) {\n  // Try: kaleidoscope(sketch(), 8, shape_slider * 3)\n  sketch()\n}\n\n// Drawn by hand in sketch mode. Each stroke replays at the speed it was drawn.\nfn sketch() -> List(Path) {\n  [\n" + $string.join(
    $list.map(strokes, path_source),
    "",
  )) + "  ]\n}\n\n// n copies of paths, turned evenly around the center (plus spin degrees), each\n// tinted a different color.\nfn kaleidoscope(paths: List(Path), n: Int, spin: Int) -> List(Path) {\n  copies(paths, 0, n, spin)\n}\n\nfn copies(paths: List(Path), i: Int, n: Int, spin: Int) -> List(Path) {\n  case i == n {\n    True -> []\n    False -> {\n      let angle = i * 360 / n\n      let turned =\n        list.map(paths, fn(p) {\n          let shape = Tint(Rotate(p.shape, Point(0, 0), angle + spin), angle)\n          Path(shape, p.start, p.end, p.thickness)\n        })\n      list.append(turned, copies(paths, i + 1, n, spin))\n    }\n  }\n}\n";
}

function dedupe(loop$points) {
  while (true) {
    let points = loop$points;
    if (points instanceof $Empty) {
      return points;
    } else {
      let $ = points.tail;
      if ($ instanceof $Empty) {
        let a = points.head;
        let rest = $;
        return listPrepend(a, dedupe(rest));
      } else {
        let a = points.head;
        let b = $.head;
        if (isEqual(a, b)) {
          let rest = $.tail;
          loop$points = listPrepend(b, rest);
        } else {
          let a$1 = points.head;
          let rest$1 = $;
          return listPrepend(a$1, dedupe(rest$1));
        }
      }
    }
  }
}

function clamp(n) {
  return $int.min(500, $int.max(-500, n));
}

function to_int_point(p) {
  return [clamp($float.round(p[0])), clamp($float.round(p[1]))];
}

function distance_to_segment(p, a, b) {
  let dx = b[0] - a[0];
  let dy = b[1] - a[1];
  let length_squared = (dx * dx) + (dy * dy);
  let _block;
  let $ = length_squared === 0.0;
  if ($) {
    _block = 0.0;
  } else {
    _block = $float.min(
      1.0,
      $float.max(
        0.0,
        divideFloat(
          (((p[0] - a[0]) * dx) + ((p[1] - a[1]) * dy)),
          length_squared
        ),
      ),
    );
  }
  let t = _block;
  let ex = p[0] - (a[0] + (t * dx));
  let ey = p[1] - (a[1] + (t * dy));
  let $1 = $float.square_root((ex * ex) + (ey * ey));
  let d;
  if ($1 instanceof Ok) {
    d = $1[0];
  } else {
    throw makeError(
      "let_assert",
      FILEPATH,
      "sketch",
      153,
      "distance_to_segment",
      "Pattern match failed, no pattern matched the value.",
      {
        value: $1,
        start: 4752,
        end: 4810,
        pattern_start: 4763,
        pattern_end: 4768
      }
    )
  }
  return d;
}

/**
 * Ramer-Douglas-Peucker: keep the endpoints, and recursively keep the point
 * farthest from the line between them while it is more than tolerance away.
 */
export function simplify(points, tolerance) {
  let $ = $list.last(points);
  if (points instanceof $Empty) {
    return points;
  } else if ($ instanceof Ok) {
    let $1 = points.tail;
    if ($1 instanceof $Empty) {
      return points;
    } else if ($1.tail instanceof $Empty) {
      return points;
    } else {
      let first = points.head;
      let last = $[0];
      let $2 = $list.index_fold(
        points,
        [0, -1.0],
        (best, p, i) => {
          let d = distance_to_segment(p, first, last);
          let $3 = d > best[1];
          if ($3) {
            return [i, d];
          } else {
            return best;
          }
        },
      );
      let index = $2[0];
      let distance = $2[1];
      let $3 = distance > tolerance;
      if ($3) {
        let $4 = $list.split(points, index);
        let before = $4[0];
        let after = $4[1];
        let left = simplify(
          $list.append(before, $list.take(after, 1)),
          tolerance,
        );
        let right = simplify(after, tolerance);
        return $list.append(left, $list.drop(right, 1));
      } else {
        return listPrepend(first, listPrepend(last, $List$Empty$const));
      }
    }
  } else {
    return points;
  }
}

/**
 * Simplify each stroke and give it start and end times: each stroke lasts as
 * long as it took to draw, and the pause before it is kept up to max_gap_ms.
 */
export function timed(strokes) {
  let $ = $list.fold(
    strokes,
    [0, -1.0, $List$Empty$const],
    (state, stroke) => {
      let clock = state[0];
      let previous_end_ms = state[1];
      let acc = state[2];
      let $1 = $list.last(stroke);
      if (stroke instanceof $Empty) {
        return state;
      } else if ($1 instanceof Ok) {
        let first_ms = stroke.head[2];
        let last_ms = $1[0][2];
        let _block;
        let $2 = previous_end_ms < 0.0;
        if ($2) {
          _block = 0.0;
        } else {
          _block = $float.min(
            max_gap_ms,
            $float.max(0.0, first_ms - previous_end_ms),
          );
        }
        let gap_ms = _block;
        let start$1 = clock + $float.round(gap_ms / 100.0);
        let end = start$1 + $int.max(
          1,
          $float.round((last_ms - first_ms) / 100.0),
        );
        let _block$1;
        let _pipe = stroke;
        let _pipe$1 = $list.map(_pipe, (p) => { return [p[0], p[1]]; });
        let _pipe$2 = simplify(_pipe$1, tolerance);
        let _pipe$3 = $list.map(_pipe$2, to_int_point);
        _block$1 = dedupe(_pipe$3);
        let points = _block$1;
        let _block$2;
        if (points instanceof $Empty) {
          _block$2 = points;
        } else if (points.tail instanceof $Empty) {
          let only = points.head;
          _block$2 = listPrepend(only, listPrepend(only, $List$Empty$const));
        } else {
          _block$2 = points;
        }
        let points$1 = _block$2;
        return [
          end,
          last_ms,
          listPrepend(new TimedStroke(points$1, start$1, end), acc),
        ];
      } else {
        return state;
      }
    },
  );
  let reversed = $[2];
  return $list.reverse(reversed);
}

/**
 * The source of a draw function that replays the strokes, or Error(Nil) if
 * nothing was drawn.
 */
export function to_code(strokes) {
  let $ = timed(strokes);
  if ($ instanceof $Empty) {
    return new Error(undefined);
  } else {
    let timed_strokes = $;
    return new Ok(source(timed_strokes));
  }
}
