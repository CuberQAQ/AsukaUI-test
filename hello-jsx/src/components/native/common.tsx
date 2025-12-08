import { Color } from "@cuberqaq/asuka-ui";

export type RatioString = `${number}/${number}`;

export type PercentString = `${number}%`;

export enum CSSColor {
  aliceblue = "#f0f8ff",
  antiquewhite = "#faebd7",
  aqua = "#00ffff",
  aquamarine = "#7fffd4",
  azure = "#f0ffff",
  beige = "#f5f5dc",
  bisque = "#ffe4c4",
  black = "#000000",
  blanchedalmond = "#ffebcd",
  blue = "#0000ff",
  blueviolet = "#8a2be2",
  brown = "#a52a2a",
  burlywood = "#deb887",
  cadetblue = "#5f9ea0",
  chartreuse = "#7fff00",
  chocolate = "#d2691e",
  coral = "#ff7f50",
  cornflowerblue = "#6495ed",
  cornsilk = "#fff8dc",
  crimson = "#dc143c",
  cyan = "#00ffff",
  darkblue = "#00008b",
  darkcyan = "#008b8b",
  darkgoldenrod = "#b8860b",
  darkgray = "#a9a9a9",
  darkgreen = "#006400",
  darkgrey = "#a9a9a9",
  darkkhaki = "#bdb76b",
  darkmagenta = "#8b008b",
  darkolivegreen = "#556b2f",
  darkorange = "#ff8c00",
  darkorchid = "#9932cc",
  darkred = "#8b0000",
  darksalmon = "#e9967a",
  darkseagreen = "#8fbc8f",
  darkslateblue = "#483d8b",
  darkslategrey = "#2f4f4f",
  darkturquoise = "#00ced1",
  darkviolet = "#9400d3",
  deeppink = "#ff1493",
  deepskyblue = "#00bfff",
  dimgray = "#696969",
  dimgrey = "#696969",
  dodgerblue = "#1e90ff",
  firebrick = "#b22222",
  floralwhite = "#fffaf0",
  forestgreen = "#228b22",
  fuchsia = "#ff00ff",
  gainsboro = "#dcdcdc",
  ghostwhite = "#f8f8ff",
  gold = "#ffd700",
  goldenrod = "#daa520",
  gray = "#808080",
  green = "#008000",
  greenyellow = "#adff2f",
  grey = "#808080",
  honeydew = "#f0fff0",
  hotpink = "#ff69b4",
  indianred = "#cd5c5c",
  indigo = "#4b0082",
  ivory = "#fffff0",
  khaki = "#f0e68c",
  lavender = "#e6e6fa",
  lavenderblush = "#fff0f5",
  lawngreen = "#7cfc00",
  lemonchiffon = "#fffacd",
  lightblue = "#add8e6",
  lightcoral = "#f08080",
  lightcyan = "#e0ffff",
  lightgoldenrodyellow = "#fafad2",
  lightgray = "#d3d3d3",
  lightgreen = "#90ee90",
  lightgrey = "#d3d3d3",
  lightpink = "#ffb6c1",
  lightsalmon = "#ffa07a",
  lightseagreen = "#20b2aa",
  lightskyblue = "#87cefa",
  lightslategrey = "#778899",
  lightsteelblue = "#b0c4de",
  lightyellow = "#ffffe0",
  lime = "#00ff00",
  limegreen = "#32cd32",
  linen = "#faf0e6",
  magenta = "#ff00ff",
  maroon = "#800000",
  mediumaquamarine = "#66cdaa",
  mediumblue = "#0000cd",
  mediumorchid = "#ba55d3",
  mediumpurple = "#9370db",
  mediumseagreen = "#3cb371",
  mediumslateblue = "#7b68ee",
  mediumspringgreen = "#00fa9a",
  mediumturquoise = "#48d1cc",
  mediumvioletred = "#c71585",
  midnightblue = "#191970",
  mintcream = "#f5fffa",
  mistyrose = "#ffe4e1",
  moccasin = "#ffe4b5",
  navajowhite = "#ffdead",
  navy = "#000080",
  oldlace = "#fdf5e6",
  olive = "#808000",
  olivedrab = "#6b8e23",
  orange = "#ffa500",
  orangered = "#ff4500",
  orchid = "#da70d6",
  palegoldenrod = "#eee8aa",
  palegreen = "#98fb98",
  paleturquoise = "#afeeee",
  palevioletred = "#db7093",
  papayawhip = "#ffefd5",
  peachpuff = "#ffdab9",
  peru = "#cd853f",
  pink = "#ffc0cb",
  plum = "#dda0dd",
  powderblue = "#b0e0e6",
  purple = "#800080",
  rebeccapurple = "#663399",
  red = "#ff0000",
  rosybrown = "#bc8f8f",
  royalblue = "#4169e1",
  saddlebrown = "#8b4513",
  salmon = "#fa8072",
  sandybrown = "#f4a460",
  seagreen = "#2e8b57",
  seashell = "#fff5ee",
  sienna = "#a0522d",
  silver = "#c0c0c0",
  skyblue = "#87ceeb",
  slateblue = "#6a5acd",
  slategray = "#708090",
  snow = "#fffafa",
  springgreen = "#00ff7f",
  steelblue = "#4682b4",
  tan = "#d2b48c",
  teal = "#008080",
  thistle = "#d8bfd8",
  tomato = "#ff6347",
  turquoise = "#40e0d0",
  violet = "#ee82ee",
  wheat = "#f5deb3",
  white = "#ffffff",
  whitesmoke = "#f5f5f5",
  yellow = "#ffff00",
  yellowgreen = "#9acd32",
}

export type ColorUnion =
  | number
  | `#${string}`
  | `rgb(${number},${number},${number})`
  | `rgba(${number},${number},${number},${number})`
  | `hsl(${number},${number}%,${number}%)`
  | `hsla(${number},${number}%,${number}%,${number})`
  | "transparent"
  | keyof typeof CSSColor;

export function hslToRgb(
  h: number,
  s: number,
  l: number
): { r: number; g: number; b: number } {
  h = h % 360; // 保证在 0–360
  s = Math.max(0, Math.min(1, s));
  l = Math.max(0, Math.min(1, l));

  if (s === 0) {
    const gray = Math.round(l * 255);
    return { r: gray, g: gray, b: gray };
  }

  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;

  const hue2rgb = (p: number, q: number, t: number): number => {
    if (t < 0) t += 1;
    if (t > 1) t -= 1;
    if (t < 1 / 6) return p + (q - p) * 6 * t;
    if (t < 1 / 2) return q;
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
    return p;
  };

  const r = Math.round(hue2rgb(p, q, h / 360 + 1 / 3) * 255);
  const g = Math.round(hue2rgb(p, q, h / 360) * 255);
  const b = Math.round(hue2rgb(p, q, h / 360 - 1 / 3) * 255);

  return { r, g, b };
}

// 数字颜色暂不支持 alpha
export function parseColor(color: ColorUnion): {
  color: number;
  alpha?: number;
};
export function parseColor(color: undefined): undefined;
export function parseColor(
  color: ColorUnion | undefined
): { color: number; alpha?: number } | undefined;
export function parseColor(
  color: ColorUnion | undefined
): { color: number; alpha?: number } | undefined {
  if (color === undefined) return undefined;
  if (typeof color === "number") {
    // 数字颜色不支持 alpha, 因为无法判断位数
    return { color };
  }

  if (color in CSSColor)
    color = CSSColor[color as keyof typeof CSSColor] as `#${string}`;

  if (color.startsWith("#") || color.startsWith("0x")) {
    let _color;
    if (color.startsWith("#")) {
      _color = color.slice(1);
    } else {
      _color = color.slice(2);
    }
    if (_color.length === 6) {
      return { color: parseInt(_color, 16) };
    } else if (_color.length === 3) {
      return {
        color: Color.rgb(
          parseInt(_color.slice(0, 2), 16) << 4,
          parseInt(_color.slice(2, 4), 16) << 4,
          parseInt(_color.slice(4, 6), 16) << 4
        ),
      };
    } else if (_color.length === 8) {
      return {
        color: parseInt(_color.slice(0, 6), 16),
        alpha: parseInt(_color.slice(6, 8), 16),
      };
    } else if (_color.length === 4) {
      return {
        color: parseInt(_color.slice(0, 3), 16) << 4,
        alpha: parseInt(_color.slice(3, 4), 16) << 4,
      };
    }
  } else if (color.startsWith("rgba(")) {
    const [r, g, b, a] = color.slice(5, -1).split(",");
    return {
      color: Color.rgb(parseInt(r), parseInt(g), parseInt(b)),
      alpha: Math.min(255, ~~(parseFloat(a) * 255)),
    };
  } else if (color.startsWith("rgb(")) {
    const [r, g, b] = color.slice(4, -1).split(",");
    return { color: Color.rgb(parseInt(r), parseInt(g), parseInt(b)) };
  } else if (color.startsWith("hsla(")) {
    const [h, s, l, a] = color.slice(5, -1).split(",");
    const { r, g, b } = hslToRgb(parseInt(h), parseFloat(s), parseFloat(l));
    return {
      color: Color.rgb(r, g, b),
      alpha: Math.min(255, ~~(parseFloat(a) * 255)),
    };
  } else if (color.startsWith("hsl(")) {
    const [h, s, l] = color.slice(4, -1).split(",");
    const { r, g, b } = hslToRgb(parseInt(h), parseFloat(s), parseFloat(l));
    return { color: Color.rgb(r, g, b) };
  }
  console.log(`unknown color ${color}`);
  return { color: 0xffffff };
}
