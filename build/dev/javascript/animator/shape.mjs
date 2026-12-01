//# sourceMappingURL=shape.mjs.map
import { CustomType as $CustomType } from "./gleam.mjs";

export class Point extends $CustomType {
  constructor(x, y) {
    super();
    this.x = x;
    this.y = y;
  }
}
export const Point$Point = (x, y) => new Point(x, y);
export const Point$isPoint = (value) => value instanceof Point;
export const Point$Point$x = (value) => value.x;
export const Point$Point$0 = (value) => value.x;
export const Point$Point$y = (value) => value.y;
export const Point$Point$1 = (value) => value.y;

export class Line extends $CustomType {
  constructor(start, end) {
    super();
    this.start = start;
    this.end = end;
  }
}
export const Shape$Line = (start, end) => new Line(start, end);
export const Shape$isLine = (value) => value instanceof Line;
export const Shape$Line$start = (value) => value.start;
export const Shape$Line$0 = (value) => value.start;
export const Shape$Line$end = (value) => value.end;
export const Shape$Line$1 = (value) => value.end;

export class Circle extends $CustomType {
  constructor(center, radius) {
    super();
    this.center = center;
    this.radius = radius;
  }
}
export const Shape$Circle = (center, radius) => new Circle(center, radius);
export const Shape$isCircle = (value) => value instanceof Circle;
export const Shape$Circle$center = (value) => value.center;
export const Shape$Circle$0 = (value) => value.center;
export const Shape$Circle$radius = (value) => value.radius;
export const Shape$Circle$1 = (value) => value.radius;

export class Arc extends $CustomType {
  constructor(center, radius, start_angle, end_angle) {
    super();
    this.center = center;
    this.radius = radius;
    this.start_angle = start_angle;
    this.end_angle = end_angle;
  }
}
export const Shape$Arc = (center, radius, start_angle, end_angle) =>
  new Arc(center, radius, start_angle, end_angle);
export const Shape$isArc = (value) => value instanceof Arc;
export const Shape$Arc$center = (value) => value.center;
export const Shape$Arc$0 = (value) => value.center;
export const Shape$Arc$radius = (value) => value.radius;
export const Shape$Arc$1 = (value) => value.radius;
export const Shape$Arc$start_angle = (value) => value.start_angle;
export const Shape$Arc$2 = (value) => value.start_angle;
export const Shape$Arc$end_angle = (value) => value.end_angle;
export const Shape$Arc$3 = (value) => value.end_angle;

export class Curve extends $CustomType {
  constructor(start, control, end) {
    super();
    this.start = start;
    this.control = control;
    this.end = end;
  }
}
export const Shape$Curve = (start, control, end) =>
  new Curve(start, control, end);
export const Shape$isCurve = (value) => value instanceof Curve;
export const Shape$Curve$start = (value) => value.start;
export const Shape$Curve$0 = (value) => value.start;
export const Shape$Curve$control = (value) => value.control;
export const Shape$Curve$1 = (value) => value.control;
export const Shape$Curve$end = (value) => value.end;
export const Shape$Curve$2 = (value) => value.end;

export class Polygon extends $CustomType {
  constructor(points) {
    super();
    this.points = points;
  }
}
export const Shape$Polygon = (points) => new Polygon(points);
export const Shape$isPolygon = (value) => value instanceof Polygon;
export const Shape$Polygon$points = (value) => value.points;
export const Shape$Polygon$0 = (value) => value.points;

export class Spiro extends $CustomType {
  constructor(center, outer, inner, pen) {
    super();
    this.center = center;
    this.outer = outer;
    this.inner = inner;
    this.pen = pen;
  }
}
export const Shape$Spiro = (center, outer, inner, pen) =>
  new Spiro(center, outer, inner, pen);
export const Shape$isSpiro = (value) => value instanceof Spiro;
export const Shape$Spiro$center = (value) => value.center;
export const Shape$Spiro$0 = (value) => value.center;
export const Shape$Spiro$outer = (value) => value.outer;
export const Shape$Spiro$1 = (value) => value.outer;
export const Shape$Spiro$inner = (value) => value.inner;
export const Shape$Spiro$2 = (value) => value.inner;
export const Shape$Spiro$pen = (value) => value.pen;
export const Shape$Spiro$3 = (value) => value.pen;

export class Tint extends $CustomType {
  constructor(shape, hue) {
    super();
    this.shape = shape;
    this.hue = hue;
  }
}
export const Shape$Tint = (shape, hue) => new Tint(shape, hue);
export const Shape$isTint = (value) => value instanceof Tint;
export const Shape$Tint$shape = (value) => value.shape;
export const Shape$Tint$0 = (value) => value.shape;
export const Shape$Tint$hue = (value) => value.hue;
export const Shape$Tint$1 = (value) => value.hue;

export class Stroke extends $CustomType {
  constructor(points) {
    super();
    this.points = points;
  }
}
export const Shape$Stroke = (points) => new Stroke(points);
export const Shape$isStroke = (value) => value instanceof Stroke;
export const Shape$Stroke$points = (value) => value.points;
export const Shape$Stroke$0 = (value) => value.points;

export class Rotate extends $CustomType {
  constructor(shape, center, degrees) {
    super();
    this.shape = shape;
    this.center = center;
    this.degrees = degrees;
  }
}
export const Shape$Rotate = (shape, center, degrees) =>
  new Rotate(shape, center, degrees);
export const Shape$isRotate = (value) => value instanceof Rotate;
export const Shape$Rotate$shape = (value) => value.shape;
export const Shape$Rotate$0 = (value) => value.shape;
export const Shape$Rotate$center = (value) => value.center;
export const Shape$Rotate$1 = (value) => value.center;
export const Shape$Rotate$degrees = (value) => value.degrees;
export const Shape$Rotate$2 = (value) => value.degrees;

export class Scale extends $CustomType {
  constructor(shape, center, x_percent, y_percent) {
    super();
    this.shape = shape;
    this.center = center;
    this.x_percent = x_percent;
    this.y_percent = y_percent;
  }
}
export const Shape$Scale = (shape, center, x_percent, y_percent) =>
  new Scale(shape, center, x_percent, y_percent);
export const Shape$isScale = (value) => value instanceof Scale;
export const Shape$Scale$shape = (value) => value.shape;
export const Shape$Scale$0 = (value) => value.shape;
export const Shape$Scale$center = (value) => value.center;
export const Shape$Scale$1 = (value) => value.center;
export const Shape$Scale$x_percent = (value) => value.x_percent;
export const Shape$Scale$2 = (value) => value.x_percent;
export const Shape$Scale$y_percent = (value) => value.y_percent;
export const Shape$Scale$3 = (value) => value.y_percent;

export class Move extends $CustomType {
  constructor(shape, dx, dy) {
    super();
    this.shape = shape;
    this.dx = dx;
    this.dy = dy;
  }
}
export const Shape$Move = (shape, dx, dy) => new Move(shape, dx, dy);
export const Shape$isMove = (value) => value instanceof Move;
export const Shape$Move$shape = (value) => value.shape;
export const Shape$Move$0 = (value) => value.shape;
export const Shape$Move$dx = (value) => value.dx;
export const Shape$Move$1 = (value) => value.dx;
export const Shape$Move$dy = (value) => value.dy;
export const Shape$Move$2 = (value) => value.dy;

export class Path extends $CustomType {
  constructor(shape, start, end, thickness) {
    super();
    this.shape = shape;
    this.start = start;
    this.end = end;
    this.thickness = thickness;
  }
}
export const Path$Path = (shape, start, end, thickness) =>
  new Path(shape, start, end, thickness);
export const Path$isPath = (value) => value instanceof Path;
export const Path$Path$shape = (value) => value.shape;
export const Path$Path$0 = (value) => value.shape;
export const Path$Path$start = (value) => value.start;
export const Path$Path$1 = (value) => value.start;
export const Path$Path$end = (value) => value.end;
export const Path$Path$2 = (value) => value.end;
export const Path$Path$thickness = (value) => value.thickness;
export const Path$Path$3 = (value) => value.thickness;
