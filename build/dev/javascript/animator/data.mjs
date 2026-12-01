//# sourceMappingURL=data.mjs.map
import * as $json from "../gleam_json/gleam/json.mjs";
import * as $decode from "../gleam_stdlib/gleam/dynamic/decode.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $string from "../gleam_stdlib/gleam/string.mjs";
import {
  storageGet as storage_get,
  storageSet as storage_set,
  promptDrawingName as prompt_drawing_name,
} from "./data_ffi.mjs";
import * as $examples from "./examples.mjs";
import {
  Ok,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
} from "./gleam.mjs";

export { prompt_drawing_name, storage_get, storage_set };

export class Library extends $CustomType {
  constructor(drawings, current) {
    super();
    this.drawings = drawings;
    this.current = current;
  }
}
export const Library$Library = (drawings, current) =>
  new Library(drawings, current);
export const Library$isLibrary = (value) => value instanceof Library;
export const Library$Library$drawings = (value) => value.drawings;
export const Library$Library$0 = (value) => value.drawings;
export const Library$Library$current = (value) => value.current;
export const Library$Library$1 = (value) => value.current;

/**
 * The source a newly created drawing starts with.
 */
export const new_drawing_source = "fn draw(shape_slider: Int) -> List(Path) {\n  [Path(Line(Point(0, 0), Point(100, 100)), 0, 10, 2)]\n}\n";

const drawing_key_prefix = "animator/drawing/";

const index_key = "animator/library";

/**
 * The library a browser with nothing saved starts with.
 */
export function default_library() {
  let _block;
  let $ = $examples.all;
  if ($ instanceof $Empty) {
    _block = "";
  } else {
    let name = $.head[0];
    _block = name;
  }
  let current = _block;
  return new Library($examples.all, current);
}

export function source_of(library, name) {
  let _pipe = $list.key_find(library.drawings, name);
  return $result.unwrap(_pipe, "");
}

/**
 * The source of the open drawing ("" if it is somehow missing).
 */
export function current_source(library) {
  return source_of(library, library.current);
}

export function names(library) {
  return $list.map(library.drawings, (d) => { return d[0]; });
}

/**
 * Replace the open drawing's source.
 */
export function set_current_source(library, source) {
  return new Library(
    $list.key_set(library.drawings, library.current, source),
    library.current,
  );
}

/**
 * Open the drawing called name, if it exists.
 */
export function open(library, name) {
  let $ = $list.key_find(library.drawings, name);
  if ($ instanceof Ok) {
    return new Library(library.drawings, name);
  } else {
    return library;
  }
}

/**
 * Add a drawing called name (trimmed) and open it. A blank name changes
 * nothing, and an existing name just opens that drawing.
 */
export function add(library, name) {
  let name$1 = $string.trim(name);
  let $ = $list.key_find(library.drawings, name$1);
  if (name$1 === "") {
    return library;
  } else if ($ instanceof Ok) {
    return open(library, name$1);
  } else {
    return new Library(
      $list.append(
        library.drawings,
        listPrepend([name$1, new_drawing_source], $List$Empty$const),
      ),
      name$1,
    );
  }
}

function unique_name(loop$library, loop$base, loop$n) {
  while (true) {
    let library = loop$library;
    let base = loop$base;
    let n = loop$n;
    let _block;
    if (n === 1) {
      _block = base;
    } else {
      _block = (base + " ") + $int.to_string(n);
    }
    let candidate = _block;
    let $ = $list.key_find(library.drawings, candidate);
    if ($ instanceof Ok) {
      loop$library = library;
      loop$base = base;
      loop$n = n + 1;
    } else {
      return candidate;
    }
  }
}

/**
 * Add a drawing with the given source and open it. A blank name changes
 * nothing; a name that is taken gets a number ("doodle 2"), so nothing is
 * overwritten.
 */
export function add_with_source(library, name, source) {
  let $ = $string.trim(name);
  if ($ === "") {
    return library;
  } else {
    let trimmed = $;
    let name$1 = unique_name(library, trimmed, 1);
    return new Library(
      $list.append(
        library.drawings,
        listPrepend([name$1, source], $List$Empty$const),
      ),
      name$1,
    );
  }
}

export function encode_index(library) {
  let _pipe = $json.object(
    listPrepend(
      ["current", $json.string(library.current)],
      listPrepend(
        ["names", $json.array(names(library), $json.string)],
        $List$Empty$const,
      ),
    ),
  );
  return $json.to_string(_pipe);
}

/**
 * The (current, names) recorded in an index string.
 */
export function decode_index(text) {
  let decoder = $decode.field(
    "current",
    $decode.string,
    (current) => {
      return $decode.field(
        "names",
        $decode.list($decode.string),
        (names) => { return $decode.success([current, names]); },
      );
    },
  );
  let _pipe = $json.parse(text, decoder);
  return $result.replace_error(_pipe, undefined);
}

/**
 * The library saved in localStorage, or the examples if none is saved.
 */
export function load() {
  let $ = (() => {
    let _pipe = storage_get(index_key);
    return $result.try$(_pipe, decode_index);
  })();
  if ($ instanceof Ok) {
    let $1 = $[0][1];
    if ($1 instanceof $Empty) {
      return default_library();
    } else {
      let current = $[0][0];
      let saved_names = $1;
      let drawings = $list.map(
        saved_names,
        (name) => {
          let _block;
          let _pipe = storage_get(drawing_key_prefix + name);
          let _pipe$1 = $result.lazy_or(
            _pipe,
            () => { return $list.key_find($examples.all, name); },
          );
          _block = $result.unwrap(_pipe$1, "");
          let source = _block;
          return [name, source];
        },
      );
      let library = new Library(drawings, "");
      let $2 = $list.key_find(drawings, current);
      if ($2 instanceof Ok) {
        return new Library(library.drawings, current);
      } else if (drawings instanceof $Empty) {
        return library;
      } else {
        let first = drawings.head[0];
        return new Library(library.drawings, first);
      }
    }
  } else {
    return default_library();
  }
}

/**
 * Save the library's index and every drawing's source.
 */
export function save(library) {
  $list.each(
    library.drawings,
    (d) => { return storage_set(drawing_key_prefix + d[0], d[1]); },
  );
  return storage_set(index_key, encode_index(library));
}

/**
 * Save just the index and the open drawing's source (what an edit changes).
 */
export function save_current(library) {
  storage_set(drawing_key_prefix + library.current, current_source(library));
  return storage_set(index_key, encode_index(library));
}
