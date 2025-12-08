import { mergeProps } from "@cuberqaq/asuka-ui/solid";
import View, { ViewStyle } from "./View";
import { TailwindClass, tw } from "./tailwind";

type ImageSource =
  | string
  | {
      uri: string;
      width?: number;
      height?: number;
      scale?: number;
      // method?: string;
      // headers?: Record<string, string>;
      // body?: string;
    };

export type ImageStyle = {
  opacity?: number;
  // overflow;
  // overlayColorAndroid;
  resizeMode?: "cover" | "contain" | "stretch" | "repeat" | "center";
  objectFit?: "cover" | "contain" | "fill" | "scale-down";
} & ViewStyle;

type ImageProps = {
  source: ImageSource;
  style?: ImageStyle;

  class?: TailwindClass | TailwindClass[] | string;
  className?: TailwindClass | TailwindClass[] | string;
};

function normalizeImageSource(source: ImageSource) {
  if (typeof source === "string") {
    return { uri: source };
  }
  return source;
}

function Image(props: ImageProps) {
  if (props.class || props.className) {
    props = mergeProps(props, {
      style: tw(props.class || props.className || ""),
    }) as any;
  }
  const source = normalizeImageSource(props.source);
  // TODO web image support
  return (
    <View style={props.style}>
      <img
        src={source.uri}
        alpha={props.style?.opacity && ~~(props.style.opacity * 255)}
      />
    </View>
  );
}
export default Image;
