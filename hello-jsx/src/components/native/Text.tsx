import { type JSX } from "@cuberqaq/asuka-ui/jsx-runtime";
import View, { ViewStyle } from "./View";
import { ColorUnion, parseColor } from "./common";
// import { splitProps } from "@cuberqaq/asuka-ui/solid";
import { AsukaNode } from "@cuberqaq/asuka-ui";
import hmUI from "@zos/ui";
import { TailwindClass, tw } from "./tailwind";
import { mergeProps } from "@cuberqaq/asuka-ui/solid";

type Element = JSX.Element | number | string;

export type TextStyle = {
  // textShadowOffset;
  // textShadowColor: ColorUnion;
  // textShadowRadius: number;

  fontSize?: number;
  color?: ColorUnion;
  letterSpacing?: number;
  lineHeight?: number;
  // fontStyle: 'normal' | 'italic';
  // fontWeight;

  fontFamily?: string;
  textAlign?: "auto" | "left" | "right" | "center"; //"justify";
  // textAlignVertical; // only android
  textTransform?: "none" | "uppercase" | "lowercase" | "capitalize";

  // textDecorationColor;
  // textDecorationLine: 'none'| 'underline'| 'line-through' | 'underline line-through';
} & ViewStyle;
type TextProps = {
  style?: TextStyle;
  children?: Element | Element[] | null;
  class?: TailwindClass | TailwindClass[] | string;
  className?: TailwindClass | TailwindClass[] | string;
};

const textAlignMap: Record<NonNullable<TextStyle["textAlign"]>, number> = {
  auto: hmUI.align.CENTER_H,
  left: hmUI.align.LEFT,
  right: hmUI.align.RIGHT,
  center: hmUI.align.CENTER_H,
};

function getTextFromItem(item: Element) {
  if (typeof item === "string") {
    return item;
  } else if (typeof item === "number") {
    return String(item);
  } else if (item instanceof AsukaNode) {
    throw new Error(
      "Text Component can't nest another Element. Nested Text Component will be supported in the future."
    );
  }
  return "";
}
function getParagraph(children: Element | Element[] | null | undefined) {
  let text = "";
  if (children) {
    if (Array.isArray(children)) {
      text = children.map(getTextFromItem).join("");
    } else {
      text = getTextFromItem(children);
    }
  }
  return text;
}

function transformText(
  text: string,
  textTransform: TextStyle["textTransform"]
) {
  switch (textTransform) {
    case "uppercase":
      return text.toUpperCase();
    case "lowercase":
      return text.toLowerCase();
    case "capitalize":
      return text
        .split(" ")
        .map(
          (word) => (word[0]?.toUpperCase() ?? "") + word.slice(1).toLowerCase()
        )
        .join(" ");
    default:
      return text;
  }
}

function Text(props: TextProps) {
  if (props.class || props.className) {
    props = mergeProps(props, {
      style: tw(props.class || props.className || ""),
    }) as any;
  }

  let text = getParagraph(props.children);
  if (props.style?.textTransform) {
    text = transformText(text, props.style.textTransform);
  }

  const { color, alpha } = parseColor(props.style?.color) ?? {};
  // get all text
  return (
    <View style={props.style}>
      <text
        text={text}
        text_size={props.style?.fontSize}
        color={color}
        char_space={props.style?.letterSpacing}
        line_space={
          props.style?.lineHeight &&
          props.style.lineHeight - (props.style.fontSize ?? 24) // TODO maybe cause problem
        }
        font={props.style?.fontFamily}
        alpha={alpha}
        align_h={props.style?.textAlign && textAlignMap[props.style.textAlign]}
      ></text>
    </View>
  );
}

export default Text;
