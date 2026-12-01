//# sourceMappingURL=app.mjs.map
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $option from "../gleam_stdlib/gleam/option.mjs";
import { Some, Option$None$const } from "../gleam_stdlib/gleam/option.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $string from "../gleam_stdlib/gleam/string.mjs";
import * as $lustre from "../lustre/lustre.mjs";
import * as $attr from "../lustre/lustre/attribute.mjs";
import * as $effect from "../lustre/lustre/effect.mjs";
import * as $element from "../lustre/lustre/element.mjs";
import * as $html from "../lustre/lustre/element/html.mjs";
import * as $keyed from "../lustre/lustre/element/keyed.mjs";
import * as $event from "../lustre/lustre/event.mjs";
import * as $builtins from "./builtins.mjs";
import * as $data from "./data.mjs";
import * as $drawing from "./drawing.mjs";
import * as $editor from "./editor.mjs";
import * as $errors from "./errors.mjs";
import {
  Ok,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  makeError,
  remainderInt,
} from "./gleam.mjs";
import * as $parser from "./parser.mjs";
import * as $render from "./render.mjs";
import * as $shape from "./shape.mjs";
import * as $sketch from "./sketch.mjs";

const FILEPATH = "src/app.gleam";

export class Model extends $CustomType {
  constructor(library, code_open, error, shape, speed, paused, menu_version, sketching, glow) {
    super();
    this.library = library;
    this.code_open = code_open;
    this.error = error;
    this.shape = shape;
    this.speed = speed;
    this.paused = paused;
    this.menu_version = menu_version;
    this.sketching = sketching;
    this.glow = glow;
  }
}
export const Model$Model = (library, code_open, error, shape, speed, paused, menu_version, sketching, glow) =>
  new Model(library,
  code_open,
  error,
  shape,
  speed,
  paused,
  menu_version,
  sketching,
  glow);
export const Model$isModel = (value) => value instanceof Model;
export const Model$Model$library = (value) => value.library;
export const Model$Model$0 = (value) => value.library;
export const Model$Model$code_open = (value) => value.code_open;
export const Model$Model$1 = (value) => value.code_open;
export const Model$Model$error = (value) => value.error;
export const Model$Model$2 = (value) => value.error;
export const Model$Model$shape = (value) => value.shape;
export const Model$Model$3 = (value) => value.shape;
export const Model$Model$speed = (value) => value.speed;
export const Model$Model$4 = (value) => value.speed;
export const Model$Model$paused = (value) => value.paused;
export const Model$Model$5 = (value) => value.paused;
export const Model$Model$menu_version = (value) => value.menu_version;
export const Model$Model$6 = (value) => value.menu_version;
export const Model$Model$sketching = (value) => value.sketching;
export const Model$Model$7 = (value) => value.sketching;
export const Model$Model$glow = (value) => value.glow;
export const Model$Model$8 = (value) => value.glow;

export class SetCode extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetCode = ($0) => new SetCode($0);
export const Msg$isSetCode = (value) => value instanceof SetCode;
export const Msg$SetCode$0 = (value) => value[0];

export class SetShape extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetShape = ($0) => new SetShape($0);
export const Msg$isSetShape = (value) => value instanceof SetShape;
export const Msg$SetShape$0 = (value) => value[0];

export class SetSpeed extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetSpeed = ($0) => new SetSpeed($0);
export const Msg$isSetSpeed = (value) => value instanceof SetSpeed;
export const Msg$SetSpeed$0 = (value) => value[0];

export class TogglePause extends $CustomType {}
export const Msg$TogglePause$const = new TogglePause();
export const Msg$TogglePause = () => Msg$TogglePause$const;
export const Msg$isTogglePause = (value) => value instanceof TogglePause;

export class ResetClock extends $CustomType {}
export const Msg$ResetClock$const = new ResetClock();
export const Msg$ResetClock = () => Msg$ResetClock$const;
export const Msg$isResetClock = (value) => value instanceof ResetClock;

export class ToggleGlow extends $CustomType {}
export const Msg$ToggleGlow$const = new ToggleGlow();
export const Msg$ToggleGlow = () => Msg$ToggleGlow$const;
export const Msg$isToggleGlow = (value) => value instanceof ToggleGlow;

export class StartSketch extends $CustomType {}
export const Msg$StartSketch$const = new StartSketch();
export const Msg$StartSketch = () => Msg$StartSketch$const;
export const Msg$isStartSketch = (value) => value instanceof StartSketch;

export class ClearSketch extends $CustomType {}
export const Msg$ClearSketch$const = new ClearSketch();
export const Msg$ClearSketch = () => Msg$ClearSketch$const;
export const Msg$isClearSketch = (value) => value instanceof ClearSketch;

export class CancelSketch extends $CustomType {}
export const Msg$CancelSketch$const = new CancelSketch();
export const Msg$CancelSketch = () => Msg$CancelSketch$const;
export const Msg$isCancelSketch = (value) => value instanceof CancelSketch;

export class FinishSketch extends $CustomType {}
export const Msg$FinishSketch$const = new FinishSketch();
export const Msg$FinishSketch = () => Msg$FinishSketch$const;
export const Msg$isFinishSketch = (value) => value instanceof FinishSketch;

export class SketchNamed extends $CustomType {
  constructor(name, code) {
    super();
    this.name = name;
    this.code = code;
  }
}
export const Msg$SketchNamed = (name, code) => new SketchNamed(name, code);
export const Msg$isSketchNamed = (value) => value instanceof SketchNamed;
export const Msg$SketchNamed$name = (value) => value.name;
export const Msg$SketchNamed$0 = (value) => value.name;
export const Msg$SketchNamed$code = (value) => value.code;
export const Msg$SketchNamed$1 = (value) => value.code;

export class SelectDrawing extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SelectDrawing = ($0) => new SelectDrawing($0);
export const Msg$isSelectDrawing = (value) => value instanceof SelectDrawing;
export const Msg$SelectDrawing$0 = (value) => value[0];

export class NewDrawingNamed extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$NewDrawingNamed = ($0) => new NewDrawingNamed($0);
export const Msg$isNewDrawingNamed = (value) =>
  value instanceof NewDrawingNamed;
export const Msg$NewDrawingNamed$0 = (value) => value[0];

export class ToggleCode extends $CustomType {}
export const Msg$ToggleCode$const = new ToggleCode();
export const Msg$ToggleCode = () => Msg$ToggleCode$const;
export const Msg$isToggleCode = (value) => value instanceof ToggleCode;

const palette = /* @__PURE__ */ listPrepend(
  "#f4a261",
  listPrepend(
    "#2a9d8f",
    listPrepend(
      "#e9c46a",
      listPrepend(
        "#e76f51",
        listPrepend(
          "#8ab4f8",
          listPrepend("#c792ea", listPrepend("#a3be8c", $List$Empty$const)),
        ),
      ),
    ),
  ),
);

const default_shape = 50;

const new_drawing_option = "";

/**
 * Your app's public address, once you've deployed it in Problem 13, such as
 * "https://your-username.github.io/animator/".
 */
export const public_url = "https://rajh995.github.io/animator/";

/**
 * Set to True if you would like your app's URL included in the course gallery.
 */
export const include_app_in_gallery = false;

/**
 * A link to your video from Problem 14, which anyone with the link can watch.
 */
export const video_url = "";

/**
 * Set to True if you would like your video included in the course gallery.
 */
export const include_video_in_gallery = false;

function color_at(i) {
  let n = $list.length(palette);
  let _pipe = $list.drop(palette, remainderInt(i, n));
  let _pipe$1 = $list.first(_pipe);
  return $result.unwrap(_pipe$1, "#ffffff");
}

function set_drawing(paths) {
  let render_paths = $list.index_map(
    paths,
    (path, i) => { return $render.render_path(path, color_at(i)); },
  );
  return $effect.from((_) => { return $render.set_drawing(render_paths); });
}

function run_source(shape_slider, source) {
  let $ = $parser.parse_program(source, $builtins.global_frame());
  if ($ instanceof Ok) {
    let program = $[0];
    let _pipe = $drawing.try_draw(shape_slider, program);
    return $result.map_error(_pipe, $errors.error_message);
  } else {
    return $;
  }
}

function redraw(model) {
  let $ = run_source(model.shape, $data.current_source(model.library));
  if ($ instanceof Ok) {
    let paths = $[0];
    return [
      new Model(
        model.library,
        model.code_open,
        Option$None$const,
        model.shape,
        model.speed,
        model.paused,
        model.menu_version,
        model.sketching,
        model.glow,
      ),
      set_drawing(paths),
    ];
  } else {
    let msg = $[0];
    return [
      new Model(
        model.library,
        model.code_open,
        new Some(msg),
        model.shape,
        model.speed,
        model.paused,
        model.menu_version,
        model.sketching,
        model.glow,
      ),
      set_drawing($List$Empty$const),
    ];
  }
}

export function init(_) {
  let library = $data.load();
  let model = new Model(
    library,
    true,
    Option$None$const,
    default_shape,
    1.0,
    false,
    0,
    false,
    false,
  );
  let $ = redraw(model);
  let model$1 = $[0];
  let draw = $[1];
  return [
    model$1,
    $effect.batch(
      listPrepend(
        $editor.mount(
          $data.current_source(library),
          (var0) => { return new SetCode(var0); },
        ),
        listPrepend(
          draw,
          listPrepend(
            $effect.from((_) => { return $data.save(library); }),
            $List$Empty$const,
          ),
        ),
      ),
    ),
  ];
}

function show_drawing(model, library) {
  let $ = redraw(
    new Model(
      library,
      model.code_open,
      model.error,
      model.shape,
      model.speed,
      model.paused,
      model.menu_version,
      model.sketching,
      model.glow,
    ),
  );
  let model$1 = $[0];
  let draw = $[1];
  return [
    model$1,
    $effect.batch(
      listPrepend(
        $editor.mount(
          $data.current_source(library),
          (var0) => { return new SetCode(var0); },
        ),
        listPrepend(
          $effect.from(
            (_) => {
              $data.save_current(library);
              return $render.reset_clock();
            },
          ),
          listPrepend(draw, $List$Empty$const),
        ),
      ),
    ),
  ];
}

function apply_speed(model) {
  let _block;
  let $ = model.paused;
  if ($) {
    _block = 0.0;
  } else {
    _block = model.speed;
  }
  let rate = _block;
  return $effect.from((_) => { return $render.set_speed(rate); });
}

function parse_number(text) {
  let _pipe = $float.parse(text);
  return $result.lazy_or(
    _pipe,
    () => {
      let _pipe$1 = $int.parse(text);
      return $result.map(_pipe$1, $int.to_float);
    },
  );
}

export function update(model, msg) {
  if (msg instanceof SetCode) {
    let text = msg[0];
    let library = $data.set_current_source(model.library, text);
    let $ = redraw(
      new Model(
        library,
        model.code_open,
        model.error,
        model.shape,
        model.speed,
        model.paused,
        model.menu_version,
        model.sketching,
        model.glow,
      ),
    );
    let model$1 = $[0];
    let draw = $[1];
    return [
      model$1,
      $effect.batch(
        listPrepend(
          draw,
          listPrepend(
            $effect.from((_) => { return $data.save_current(library); }),
            $List$Empty$const,
          ),
        ),
      ),
    ];
  } else if (msg instanceof SetShape) {
    let text = msg[0];
    let $ = $int.parse(text);
    if ($ instanceof Ok) {
      let shape = $[0];
      return redraw(
        new Model(
          model.library,
          model.code_open,
          model.error,
          shape,
          model.speed,
          model.paused,
          model.menu_version,
          model.sketching,
          model.glow,
        ),
      );
    } else {
      return [model, $effect.none()];
    }
  } else if (msg instanceof SetSpeed) {
    let text = msg[0];
    let $ = parse_number(text);
    if ($ instanceof Ok) {
      let speed = $[0];
      let model$1 = new Model(
        model.library,
        model.code_open,
        model.error,
        model.shape,
        speed,
        false,
        model.menu_version,
        model.sketching,
        model.glow,
      );
      return [model$1, apply_speed(model$1)];
    } else {
      return [model, $effect.none()];
    }
  } else if (msg instanceof TogglePause) {
    let model$1 = new Model(
      model.library,
      model.code_open,
      model.error,
      model.shape,
      model.speed,
      !model.paused,
      model.menu_version,
      model.sketching,
      model.glow,
    );
    return [model$1, apply_speed(model$1)];
  } else if (msg instanceof ResetClock) {
    return [model, $effect.from((_) => { return $render.reset_clock(); })];
  } else if (msg instanceof ToggleGlow) {
    let glow = !model.glow;
    return [
      new Model(
        model.library,
        model.code_open,
        model.error,
        model.shape,
        model.speed,
        model.paused,
        model.menu_version,
        model.sketching,
        glow,
      ),
      $effect.from((_) => { return $render.set_glow(glow); }),
    ];
  } else if (msg instanceof StartSketch) {
    return [
      new Model(
        model.library,
        model.code_open,
        model.error,
        model.shape,
        model.speed,
        model.paused,
        model.menu_version,
        true,
        model.glow,
      ),
      $effect.from((_) => { return $sketch.start(); }),
    ];
  } else if (msg instanceof ClearSketch) {
    return [model, $effect.from((_) => { return $sketch.clear(); })];
  } else if (msg instanceof CancelSketch) {
    return [
      new Model(
        model.library,
        model.code_open,
        model.error,
        model.shape,
        model.speed,
        model.paused,
        model.menu_version,
        false,
        model.glow,
      ),
      $effect.none(),
    ];
  } else if (msg instanceof FinishSketch) {
    return [
      model,
      $effect.from(
        (dispatch) => {
          let $ = $sketch.to_code($sketch.strokes());
          if ($ instanceof Ok) {
            let code = $[0];
            return dispatch(new SketchNamed($data.prompt_drawing_name(), code));
          } else {
            return undefined;
          }
        },
      ),
    ];
  } else if (msg instanceof SketchNamed) {
    let name = msg.name;
    let code = msg.code;
    let $ = $string.trim(name);
    if ($ === "") {
      return [model, $effect.none()];
    } else {
      return show_drawing(
        new Model(
          model.library,
          model.code_open,
          model.error,
          model.shape,
          model.speed,
          model.paused,
          model.menu_version,
          false,
          model.glow,
        ),
        $data.add_with_source(model.library, name, code),
      );
    }
  } else if (msg instanceof SelectDrawing) {
    let value = msg[0];
    let $ = value === new_drawing_option;
    if ($) {
      return [
        model,
        $effect.from(
          (dispatch) => {
            return dispatch(new NewDrawingNamed($data.prompt_drawing_name()));
          },
        ),
      ];
    } else {
      let $1 = value === model.library.current;
      if ($1) {
        return [model, $effect.none()];
      } else {
        return show_drawing(model, $data.open(model.library, value));
      }
    }
  } else if (msg instanceof NewDrawingNamed) {
    let name = msg[0];
    let $ = $string.trim(name);
    if ($ === "") {
      return [
        new Model(
          model.library,
          model.code_open,
          model.error,
          model.shape,
          model.speed,
          model.paused,
          model.menu_version + 1,
          model.sketching,
          model.glow,
        ),
        $effect.none(),
      ];
    } else {
      return show_drawing(model, $data.add(model.library, name));
    }
  } else {
    return [
      new Model(
        model.library,
        !model.code_open,
        model.error,
        model.shape,
        model.speed,
        model.paused,
        model.menu_version,
        model.sketching,
        model.glow,
      ),
      $effect.none(),
    ];
  }
}

function view_sketch_pad(model) {
  let $ = model.sketching;
  if ($) {
    return listPrepend(
      $html.canvas(
        listPrepend(
          $attr.id("sketch-canvas"),
          listPrepend($attr.class$("canvas sketch-canvas"), $List$Empty$const),
        ),
      ),
      listPrepend(
        $html.div(
          listPrepend($attr.class$("sketch-bar"), $List$Empty$const),
          listPrepend(
            $html.span(
              listPrepend($attr.class$("sketch-hint"), $List$Empty$const),
              listPrepend($html.text("Draw on the canvas"), $List$Empty$const),
            ),
            listPrepend(
              $html.button(
                listPrepend(
                  $attr.class$("icon-btn sketch-btn"),
                  listPrepend(
                    $event.on_click(Msg$FinishSketch$const),
                    $List$Empty$const,
                  ),
                ),
                listPrepend($html.text("✓ Make code"), $List$Empty$const),
              ),
              listPrepend(
                $html.button(
                  listPrepend(
                    $attr.class$("icon-btn"),
                    listPrepend(
                      $event.on_click(Msg$ClearSketch$const),
                      $List$Empty$const,
                    ),
                  ),
                  listPrepend($html.text("Clear"), $List$Empty$const),
                ),
                listPrepend(
                  $html.button(
                    listPrepend(
                      $attr.class$("icon-btn"),
                      listPrepend(
                        $event.on_click(Msg$CancelSketch$const),
                        $List$Empty$const,
                      ),
                    ),
                    listPrepend($html.text("Cancel"), $List$Empty$const),
                  ),
                  $List$Empty$const,
                ),
              ),
            ),
          ),
        ),
        $List$Empty$const,
      ),
    );
  } else {
    return listPrepend(
      $element.none(),
      listPrepend($element.none(), $List$Empty$const),
    );
  }
}

function view_anim(model) {
  return $html.div(
    listPrepend($attr.class$("canvas-area"), $List$Empty$const),
    listPrepend(
      $html.canvas(
        listPrepend(
          $attr.id("animation-canvas"),
          listPrepend($attr.class$("canvas"), $List$Empty$const),
        ),
      ),
      $list.append(
        view_sketch_pad(model),
        listPrepend(
          (() => {
            let $ = model.error;
            if ($ instanceof Some) {
              let msg = $[0];
              return $html.pre(
                listPrepend($attr.class$("error"), $List$Empty$const),
                listPrepend($html.text(msg), $List$Empty$const),
              );
            } else {
              return $element.none();
            }
          })(),
          $List$Empty$const,
        ),
      ),
    ),
  );
}

function view_sketch_button(model) {
  let $ = model.sketching;
  if ($) {
    return $element.none();
  } else {
    return $html.button(
      listPrepend(
        $attr.class$("icon-btn sketch-btn"),
        listPrepend(
          $attr.attribute("title", "Draw by hand, and get the code for it"),
          listPrepend($event.on_click(Msg$StartSketch$const), $List$Empty$const),
        ),
      ),
      listPrepend($html.text("✏️ Sketch"), $List$Empty$const),
    );
  }
}

function view_library(model) {
  let current = model.library.current;
  let options = $list.map(
    $data.names(model.library),
    (name) => {
      return $html.option(
        listPrepend(
          $attr.value(name),
          listPrepend($attr.selected(name === current), $List$Empty$const),
        ),
        name,
      );
    },
  );
  let select = $html.select(
    listPrepend(
      $attr.class$("drawing-select"),
      listPrepend(
        $attr.value(current),
        listPrepend(
          $attr.attribute("data-test-id", "drawing-select"),
          listPrepend(
            $event.on_change((var0) => { return new SelectDrawing(var0); }),
            $List$Empty$const,
          ),
        ),
      ),
    ),
    $list.append(
      options,
      listPrepend(
        $html.option(
          listPrepend(
            $attr.value(new_drawing_option),
            listPrepend($attr.selected(false), $List$Empty$const),
          ),
          "+ New drawing…",
        ),
        $List$Empty$const,
      ),
    ),
  );
  return $keyed.div(
    listPrepend($attr.class$("drawing-menu"), $List$Empty$const),
    listPrepend([$int.to_string(model.menu_version), select], $List$Empty$const),
  );
}

function view_reveal_code(model) {
  let $ = model.code_open;
  if ($) {
    return $element.none();
  } else {
    return $html.button(
      listPrepend(
        $attr.class$("icon-btn"),
        listPrepend(
          $attr.attribute("title", "Show code"),
          listPrepend($event.on_click(Msg$ToggleCode$const), $List$Empty$const),
        ),
      ),
      listPrepend($html.text("⟩"), $List$Empty$const),
    );
  }
}

function view_controls(model) {
  let _block;
  let $ = model.paused;
  if ($) {
    _block = "▶";
  } else {
    _block = "⏸";
  }
  let pause_label = _block;
  let _block$1;
  let $1 = model.paused;
  if ($1) {
    _block$1 = "Play";
  } else {
    _block$1 = "Pause";
  }
  let pause_title = _block$1;
  return $html.div(
    listPrepend($attr.class$("controls"), $List$Empty$const),
    listPrepend(
      view_reveal_code(model),
      listPrepend(
        view_library(model),
        listPrepend(
          $html.label(
            listPrepend($attr.class$("control"), $List$Empty$const),
            listPrepend(
              $html.span(
                listPrepend($attr.class$("control-label"), $List$Empty$const),
                listPrepend(
                  $html.text("shape " + $int.to_string(model.shape)),
                  $List$Empty$const,
                ),
              ),
              listPrepend(
                $html.input(
                  listPrepend(
                    $attr.type_("range"),
                    listPrepend(
                      $attr.min("0"),
                      listPrepend(
                        $attr.max("100"),
                        listPrepend(
                          $attr.step("1"),
                          listPrepend(
                            $attr.value($int.to_string(model.shape)),
                            listPrepend(
                              $attr.attribute("data-test-id", "shape-slider"),
                              listPrepend(
                                $event.on_input(
                                  (var0) => { return new SetShape(var0); },
                                ),
                                $List$Empty$const,
                              ),
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
                $List$Empty$const,
              ),
            ),
          ),
          listPrepend(
            $html.label(
              listPrepend($attr.class$("control"), $List$Empty$const),
              listPrepend(
                $html.span(
                  listPrepend($attr.class$("control-label"), $List$Empty$const),
                  listPrepend(
                    $html.text(("speed " + $float.to_string(model.speed)) + "×"),
                    $List$Empty$const,
                  ),
                ),
                listPrepend(
                  $html.input(
                    listPrepend(
                      $attr.type_("range"),
                      listPrepend(
                        $attr.min("-3"),
                        listPrepend(
                          $attr.max("3"),
                          listPrepend(
                            $attr.step("0.1"),
                            listPrepend(
                              $attr.value($float.to_string(model.speed)),
                              listPrepend(
                                $attr.attribute("data-test-id", "speed-slider"),
                                listPrepend(
                                  $event.on_input(
                                    (var0) => { return new SetSpeed(var0); },
                                  ),
                                  $List$Empty$const,
                                ),
                              ),
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                  $List$Empty$const,
                ),
              ),
            ),
            listPrepend(
              $html.button(
                listPrepend(
                  $attr.class$("icon-btn"),
                  listPrepend(
                    $attr.attribute("title", pause_title),
                    listPrepend(
                      $event.on_click(Msg$TogglePause$const),
                      $List$Empty$const,
                    ),
                  ),
                ),
                listPrepend($html.text(pause_label), $List$Empty$const),
              ),
              listPrepend(
                $html.button(
                  listPrepend(
                    $attr.class$("icon-btn"),
                    listPrepend(
                      $attr.attribute("title", "Restart the animation"),
                      listPrepend(
                        $event.on_click(Msg$ResetClock$const),
                        $List$Empty$const,
                      ),
                    ),
                  ),
                  listPrepend($html.text("⟲"), $List$Empty$const),
                ),
                listPrepend(
                  $html.button(
                    listPrepend(
                      $attr.classes(
                        listPrepend(
                          ["icon-btn", true],
                          listPrepend(["active", model.glow], $List$Empty$const),
                        ),
                      ),
                      listPrepend(
                        $attr.attribute("title", "Neon mode"),
                        listPrepend(
                          $event.on_click(Msg$ToggleGlow$const),
                          $List$Empty$const,
                        ),
                      ),
                    ),
                    listPrepend($html.text("✨ Neon"), $List$Empty$const),
                  ),
                  listPrepend(view_sketch_button(model), $List$Empty$const),
                ),
              ),
            ),
          ),
        ),
      ),
    ),
  );
}

export function view(model) {
  let _block;
  let $ = model.code_open;
  if ($) {
    _block = "app";
  } else {
    _block = "app code-hidden";
  }
  let app_class = _block;
  return $html.div(
    listPrepend($attr.class$(app_class), $List$Empty$const),
    listPrepend(
      $html.div(
        listPrepend($attr.class$("code-col"), $List$Empty$const),
        listPrepend($editor.view_panel(Msg$ToggleCode$const), $List$Empty$const),
      ),
      listPrepend(
        $html.div(
          listPrepend($attr.class$("anim-col"), $List$Empty$const),
          listPrepend(
            view_controls(model),
            listPrepend(view_anim(model), $List$Empty$const),
          ),
        ),
        $List$Empty$const,
      ),
    ),
  );
}

export function main() {
  let app = $lustre.application(init, update, view);
  let $ = $lustre.start(app, "#app", undefined);
  if (!($ instanceof Ok)) {
    throw makeError(
      "let_assert",
      FILEPATH,
      "app",
      490,
      "main",
      "Pattern match failed, no pattern matched the value.",
      {
        value: $,
        start: 15125,
        end: 15174,
        pattern_start: 15136,
        pattern_end: 15141
      }
    )
  }
  return undefined;
}
