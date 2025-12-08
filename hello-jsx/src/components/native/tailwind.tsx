// tailwind-runtime.ts
// 一个最小可用的 Tailwind CSS runtime for RN-like 框架
// 包含运行时 tw() 函数 + 类型安全的 Template Literal Types

import { ColorUnion, CSSColor } from "./common";

type Style = Record<string, any>;

/* ---------------- Spacing Scale ---------------- */

/* ---------------- Template Literal Types ---------------- */
type Spacing = number | `[${number}px]`;
type ColorStr = `${keyof typeof CSSColor}-${number}` | `[${ColorUnion}]`;

type Axis = "" | "x" | "y" | "t" | "b" | "l" | "r";

type PaddingClass = `p${Axis}-${Spacing}`;
type MarginClass = `m${Axis}-${Spacing}`;
type BackgroundClass = `bg-${ColorStr}`;
type TextColorClass = `text-${ColorStr}`;
type TextSizeClass =
  | "text-sm"
  | "text-base"
  | "text-lg"
  | "text-xl"
  | "text-2xl"
  | "text-3xl"
  | "text-4xl"
  | "text-5xl"
  | "text-6xl"
  | `text-[${number}px]`;
type FontWeightClass = "font-bold" | "font-light";

type FlexDirectionClass = "flex-row" | "flex-col";
type JustifyClass =
  | "justify-center"
  | "justify-between"
  | "justify-around"
  | "justify-evenly";
type AlignItemsClass = "items-center" | "items-start" | "items-end";

type WidthClass = `w-${Spacing}`;
type HeightClass = `h-${Spacing}`;
type RoundedClass = `rounded-${Spacing}` | "rounded-full";

type LeadingClass = `leading-${Spacing}` | `leading-[${number}px]`;

export type TailwindClass =
  | "flex"
  | FlexDirectionClass
  | JustifyClass
  | AlignItemsClass
  | PaddingClass
  | MarginClass
  | BackgroundClass
  | TextColorClass
  | TextSizeClass
  | FontWeightClass
  | WidthClass
  | HeightClass
  | LeadingClass
  | RoundedClass;

// color-scale.ts

// HEX → HSL
function hexToHSL(hex: string) {
  hex = hex.replace(/^#/, "");
  const bigint = parseInt(hex, 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;

  const rNorm = r / 255;
  const gNorm = g / 255;
  const bNorm = b / 255;

  const max = Math.max(rNorm, gNorm, bNorm);
  const min = Math.min(rNorm, gNorm, bNorm);
  let h = 0,
    s = 0,
    l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case rNorm:
        h = (gNorm - bNorm) / d + (gNorm < bNorm ? 6 : 0);
        break;
      case gNorm:
        h = (bNorm - rNorm) / d + 2;
        break;
      case bNorm:
        h = (rNorm - gNorm) / d + 4;
        break;
    }
    h /= 6;
  }

  return { h: h * 360, s, l };
}

// HSL → HEX
function hslToHex(h: number, s: number, l: number) {
  h /= 360;
  const hue2rgb = (p: number, q: number, t: number) => {
    if (t < 0) t += 1;
    if (t > 1) t -= 1;
    if (t < 1 / 6) return p + (q - p) * 6 * t;
    if (t < 1 / 2) return q;
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
    return p;
  };

  let r: number, g: number, b: number;
  if (s === 0) {
    r = g = b = l; // 灰色
  } else {
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    r = hue2rgb(p, q, h + 1 / 3);
    g = hue2rgb(p, q, h);
    b = hue2rgb(p, q, h - 1 / 3);
  }

  const toHex = (x: number) => {
    const hex = Math.round(x * 255)
      .toString(16)
      .padStart(2, "0");
    return hex;
  };

  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

// 主函数：输入基底色 + 色阶 → 输出 HEX
export function getShade(baseHex: string, scale: number): string {
  const { h, s } = hexToHSL(baseHex);
  const l = (1000 - scale) / 1000;
  if (l === undefined) throw new Error(`Unsupported scale: ${scale}`);
  return hslToHex(h, s, l);
}

function getColor(str: `${keyof typeof CSSColor}-${number}`) {
  if (str.startsWith("[") && str.endsWith("]")) {
    let s = str.slice(1, -1);
    if (s.endsWith("px")) return;
    return s;
  }
  const [color, alpha] = str.split("-");
  if (!(color in CSSColor)) return;
  return getShade(CSSColor[color as keyof typeof CSSColor], parseInt(alpha));
}

function spacingScale(scale: number | string) {
  if (typeof scale === "string") {
    if (scale.startsWith("[") && scale.endsWith("]")) {
      scale = scale.slice(1, -1);
      return parseInt(scale);
    }
    scale = parseFloat(scale);
  }
  return scale * 4;
}

/* ---------------- tw() Runtime ---------------- */
export function tw(
  classNames: TailwindClass | string | TailwindClass[]
): Style {
  if (Array.isArray(classNames)) classNames = classNames.join(" ");
  const style: Style = {};
  const classes = classNames.split(/\s+/);

  for (const cls of classes) {
    switch (cls) {
      // Flexbox
      case "flex":
        style.display = "flex";
        break;
      case "flex-row":
        style.flexDirection = "row";
        break;
      case "flex-col":
        style.flexDirection = "column";
        break;
      case "items-center":
        style.alignItems = "center";
        break;
      case "items-start":
        style.alignItems = "flex-start";
        break;
      case "items-end":
        style.alignItems = "flex-end";
        break;
      case "justify-center":
        style.justifyContent = "center";
        break;
      case "justify-between":
        style.justifyContent = "space-between";
        break;
      case "justify-around":
        style.justifyContent = "space-around";
        break;
      case "justify-evenly":
        style.justifyContent = "space-evenly";
        break;

      // Font
      case "font-bold":
        style.fontWeight = "bold";
        break;
      case "font-light":
        style.fontWeight = "300";
        break;
      case "text-sm":
        style.fontSize = 14;
        break;
      case "text-base":
        style.fontSize = 16;
        break;
      case "text-lg":
        style.fontSize = 18;
        break;
      case "text-xl":
        style.fontSize = 20;
        break;
      case "text-2xl":
        style.fontSize = 24;
        break;
      case "text-3xl":
        style.fontSize = 30;
        break;
      case "text-4xl":
        style.fontSize = 36;
        break;
      case "text-5xl":
        style.fontSize = 48;
        break;
      case "text-6xl":
        style.fontSize = 60;
        break;

      default:
        // Padding
        if (cls.startsWith("p-"))
          style.padding = spacingScale(cls.replace("p-", "")) ?? 0;
        if (cls.startsWith("px-"))
          style.paddingHorizontal = spacingScale(cls.replace("px-", "")) ?? 0;
        if (cls.startsWith("py-"))
          style.paddingVertical = spacingScale(cls.replace("py-", "")) ?? 0;
        if (cls.startsWith("pt-"))
          style.paddingTop = spacingScale(cls.replace("pt-", "")) ?? 0;
        if (cls.startsWith("pb-"))
          style.paddingBottom = spacingScale(cls.replace("pb-", "")) ?? 0;
        if (cls.startsWith("pl-"))
          style.paddingLeft = spacingScale(cls.replace("pl-", "")) ?? 0;
        if (cls.startsWith("pr-"))
          style.paddingRight = spacingScale(cls.replace("pr-", "")) ?? 0;

        // Margin
        if (cls.startsWith("m-"))
          style.margin = spacingScale(cls.replace("m-", "")) ?? 0;
        if (cls.startsWith("mx-"))
          style.marginHorizontal = spacingScale(cls.replace("mx-", "")) ?? 0;
        if (cls.startsWith("my-"))
          style.marginVertical = spacingScale(cls.replace("my-", "")) ?? 0;
        if (cls.startsWith("mt-"))
          style.marginTop = spacingScale(cls.replace("mt-", "")) ?? 0;
        if (cls.startsWith("mb-"))
          style.marginBottom = spacingScale(cls.replace("mb-", "")) ?? 0;
        if (cls.startsWith("ml-"))
          style.marginLeft = spacingScale(cls.replace("ml-", "")) ?? 0;
        if (cls.startsWith("mr-"))
          style.marginRight = spacingScale(cls.replace("mr-", "")) ?? 0;

        // Background
        if (cls.startsWith("bg-"))
          style.backgroundColor = getColor(cls.replace("bg-", "") as any);

        // Leading
        if (cls.startsWith("leading-"))
          style.lineHeight = spacingScale(cls.replace("leading-", "")) ?? 0;

        // Text color
        if (cls.startsWith("text-")) {
          let color = getColor(cls.replace("text-", "") as any);
          if (color) {
            style.color = color;
          } else {
            // size
            const match = cls.match(/text-\[[0-9]+px\]/);
            if (match && match[1]) {
              style.fontSize = parseInt(match[1]);
            }
          }
        }

        // Width / Height
        if (cls.startsWith("w-"))
          style.width = spacingScale(cls.replace("w-", "")) ?? undefined;
        if (cls.startsWith("h-"))
          style.height = spacingScale(cls.replace("h-", "")) ?? undefined;

        // Rounded
        if (cls.startsWith("rounded-")) {
          const key = cls.replace("rounded-", "");
          style.borderRadius = spacingScale(key) ?? 9999;
        }
        if (cls === "rounded-full") style.borderRadius = 9999;
    }
  }

  return style;
}
