/// <reference path="../../node_modules/@cuberqaq/asuka-ui/jsx-runtime.d.ts" />
import { Color, MainAxisSize } from "@cuberqaq/asuka-ui";
import {
  Alignment,
  Axis,
  Constraints,
  CrossAxisAlignment,
  EdgeInsets,
  HorizontalDirection,
  MainAxisAlignment,
  StackFit,
  VerticalDirection,
} from "@cuberqaq/asuka-ui";
import { type JSX } from "@cuberqaq/asuka-ui/jsx-runtime";
import { px } from "@zos/utils";
import {
  ColorUnion,
  CSSColor,
  parseColor,
  PercentString,
  RatioString,
} from "./common";
import { TailwindClass, tw } from "./tailwind";
import { mergeProps } from "@cuberqaq/asuka-ui/solid";

// function normalizeChildren(children: JSXElement): JSX.Element[] | JSX.Element | null {
//   // react-native
//   if(typeof children === 'boolean' || typeof children === 'undefined' || children === null) {
//     return null;
//   }
//   if(typeof children === 'number') children = String(children);
//   if(Array.isArray(children)) {
//     // normalize array
//     return children.map(child => {
//       child
//     });
//   }
// }

// react-native
export type ViewStyle = {
  // flex container
  // alignContent?:
  //   | "flex-start"
  //   | "flex-end"
  //   | "center"
  //   | "space-between"
  //   | "space-around"
  //   | "stretch"
  //   | "space-evenly";
  alignItems?: "flex-start" | "flex-end" | "center" | "baseline" | "stretch";
  flexDirection?: "row" | "column" | "column-reverse" | "row-reverse";
  // flexWrap?: "nowrap" | "wrap" | "wrap-reverse";
  justifyContent?:
    | "flex-start"
    | "flex-end"
    | "center"
    | "space-between"
    | "space-around"
    | "space-evenly";
  gap?: number;

  display?: "none" | "flex";

  margin?: number | PercentString;
  marginBottom?: number | PercentString;
  marginLeft?: number | PercentString;
  marginRight?: number | PercentString;
  marginTop?: number | PercentString;
  marginHorizontal?: number | PercentString;
  marginVertical?: number | PercentString;

  padding?: number | PercentString;
  paddingBottom?: number | PercentString;
  paddingLeft?: number | PercentString;
  paddingRight?: number | PercentString;
  paddingTop?: number | PercentString;
  paddingHorizontal?: number | PercentString;
  paddingVertical?: number | PercentString;

  // view style
  borderWidth?: number;

  borderColor?: ColorUnion;
  borderRadius?: number;

  aspectRatio?: number | RatioString;

  width?: number | PercentString;
  height?: number | PercentString;
  maxHeight?: number | PercentString;
  maxWidth?: number | PercentString;
  minHeight?: number | PercentString;
  minWidth?: number | PercentString;

  // flexBasis?: number | PercentString;
  // flexGrow?: number;
  // TODO flutter-like 的模型不支持 basis，所有的 flexible(flex item)都只根据flex比例获得大小，
  // 因为 flex-basis: auto 需要知道子元素的尺寸，而这需要进行 intrinsic measurement，
  // 而 asuka-ui 没有实现 compute dry layout 功能，要直接调用常规的 layout 方法（可能导致实际控件渲染变更），
  // 且性能开销本就很大（可能退化到 O(n^2)）
  // flexShrink?: number; // TODO flutter-like constrains model doesn't support shrink
  flex?: number; // flex-basis: 0 ; 不支持 flex-shrink ; flex-grow = 给定flex

  alignSelf?:
    | "auto"
    | "flex-start"
    | "flex-end"
    | "center"
    // | "baseline"
    | "stretch";

  // overflow?: "visible" | "hidden" | "scroll"; // asuka ui 中，溢出效果与 zeppos 中溢出效果一致（可能造成页面可滚动）

  // zIndex?: number;

  // opacity?: number; // TODO 未来通过 context 实现

  // non implemented
  backgroundColor?: ColorUnion;
  position?: "static" | "relative" | "absolute";

  top?: number | PercentString;
  bottom?: number | PercentString;
  left?: number | PercentString;
  right?: number | PercentString;
};

type ViewProps = {
  style?: ViewStyle;
  children?: JSX.Element | JSX.Element[];
  class?: TailwindClass | TailwindClass[] | string;
  className?: TailwindClass | TailwindClass[] | string;
  // children?: JSXElement | JSXElement[];
};

const DirectionMap: Record<
  NonNullable<ViewStyle["flexDirection"]>,
  {
    direction: Axis;
    horizontalDirection?: HorizontalDirection;
    verticalDirection?: VerticalDirection;
  }
> = {
  column: {
    direction: Axis.vertical,
    verticalDirection: VerticalDirection.down,
  },
  row: {
    direction: Axis.horizontal,
    horizontalDirection: HorizontalDirection.ltr,
  },
  "column-reverse": {
    direction: Axis.vertical,
    verticalDirection: VerticalDirection.up,
  },
  "row-reverse": {
    direction: Axis.horizontal,
    horizontalDirection: HorizontalDirection.rtl,
  },
};

const JustifyContentMap: Record<
  NonNullable<ViewStyle["justifyContent"]>,
  MainAxisAlignment
> = {
  "flex-start": MainAxisAlignment.start,
  "flex-end": MainAxisAlignment.end,
  center: MainAxisAlignment.center,
  "space-between": MainAxisAlignment.spaceBetween,
  "space-around": MainAxisAlignment.spaceAround,
  "space-evenly": MainAxisAlignment.spaceEvenly,
};

const AlignItemsMap: Record<
  NonNullable<ViewStyle["alignItems"]>,
  CrossAxisAlignment
> = {
  "flex-start": CrossAxisAlignment.start,
  "flex-end": CrossAxisAlignment.end,
  center: CrossAxisAlignment.center,
  baseline: CrossAxisAlignment.baseline,
  stretch: CrossAxisAlignment.stretch,
};

function normalizeScale(scale: undefined): undefined;
function normalizeScale(scale: number | PercentString): number;
function normalizeScale(
  scale: number | PercentString | undefined
): number | undefined;
function normalizeScale(
  scale: number | PercentString | undefined
): number | undefined {
  if (typeof scale === "string") {
    return ~~(parseFloat(scale) % px(480)); // TODO 临时测试
  }
  return scale;
}

function mapPadding(style: ViewStyle): EdgeInsets {
  const edgeInsets = EdgeInsets.zero;
  if (typeof style.padding !== "undefined") {
    const padding = normalizeScale(style.padding);
    edgeInsets._up = padding;
    edgeInsets._down = padding;
    edgeInsets._left = padding;
    edgeInsets._right = padding;
  }
  if (typeof style.paddingHorizontal !== "undefined") {
    const padding = normalizeScale(style.paddingHorizontal);
    edgeInsets._left = padding;
    edgeInsets._right = padding;
  }
  if (typeof style.paddingVertical !== "undefined") {
    const padding = normalizeScale(style.paddingVertical);
    edgeInsets._up = padding;
    edgeInsets._down = padding;
  }
  if (typeof style.paddingTop !== "undefined") {
    const padding = normalizeScale(style.paddingTop);
    edgeInsets._up = padding;
  }
  if (typeof style.paddingBottom !== "undefined") {
    const padding = normalizeScale(style.paddingBottom);
    edgeInsets._down = padding;
  }
  if (typeof style.paddingLeft !== "undefined") {
    const padding = normalizeScale(style.paddingLeft);
    edgeInsets._left = padding;
  }
  if (typeof style.paddingRight !== "undefined") {
    const padding = normalizeScale(style.paddingRight);
    edgeInsets._right = padding;
  }
  return edgeInsets;
}

function mappingMargin(style: ViewStyle): EdgeInsets {
  const edgeInsets = EdgeInsets.zero;
  if (style.margin !== undefined) {
    const margin = normalizeScale(style.margin);
    edgeInsets._up = margin;
    edgeInsets._down = margin;
    edgeInsets._left = margin;
    edgeInsets._right = margin;
  }
  if (typeof style.marginHorizontal !== "undefined") {
    const margin = normalizeScale(style.marginHorizontal);
    edgeInsets._left = margin;
    edgeInsets._right = margin;
  }
  if (typeof style.marginVertical !== "undefined") {
    const margin = normalizeScale(style.marginVertical);
    edgeInsets._up = margin;
    edgeInsets._down = margin;
  }
  if (typeof style.marginTop !== "undefined") {
    const margin = normalizeScale(style.marginTop);
    edgeInsets._up = margin;
  }
  if (typeof style.marginBottom !== "undefined") {
    const margin = normalizeScale(style.marginBottom);
    edgeInsets._down = margin;
  }
  if (typeof style.marginLeft !== "undefined") {
    const margin = normalizeScale(style.marginLeft);
    edgeInsets._left = margin;
  }
  if (typeof style.marginRight !== "undefined") {
    const margin = normalizeScale(style.marginRight);
    edgeInsets._right = margin;
  }
  return edgeInsets;
}

function mapAlignSelf(
  alignSelf: ViewStyle["alignSelf"],
  direction: Axis
): {
  alignment: Alignment;
  widthFactor?: number;
  heightFactor?: number;
} {
  switch (alignSelf) {
    case "flex-start":
      return direction === Axis.horizontal
        ? {
            alignment: Alignment.top,
            widthFactor: 1,
          }
        : {
            alignment: Alignment.centerLeft,
            heightFactor: 1,
          };
    case "flex-end":
      return direction === Axis.horizontal
        ? {
            alignment: Alignment.bottom,
            widthFactor: 1,
          }
        : {
            alignment: Alignment.centerRight,
            heightFactor: 1,
          };
    case "center":
      return direction === Axis.horizontal
        ? {
            alignment: Alignment.center,
            widthFactor: 1,
          }
        : {
            alignment: Alignment.center,
            heightFactor: 1,
          };
    default:
      throw new Error("unknown alignSelf type");
  }
}

type DecoratedBoxProps = {
  // view style
  borderWidth?: number;

  borderColor?: ColorUnion;
  borderRadius?: number;
  children?: JSX.Element | JSX.Element[];

  backgroundColor?: ColorUnion;
};
// test
function _DecoratedBox(props: DecoratedBoxProps): JSX.Element {
  console.log("[AsukaUI] _DecoratedBox func");
  let { color: bgColor, alpha: bgAlpha } =
    parseColor(props.backgroundColor) ?? {};
  let { color: bdColor, alpha: bdAlpha } = parseColor(props.borderColor) ?? {
    color: 0xffffff,
  };
  return (
    <stack fit={StackFit.passthrough}>
      {props.backgroundColor !== void 0 && (
        <positioned top={0} left={0} right={0} bottom={0}>
          <fill-rect
            r={props?.borderRadius ?? 0}
            color={bgColor}
            alpha={bgAlpha}
          />
        </positioned>
      )}
      {(props.borderColor !== void 0 || props.borderWidth !== void 0) && (
        <positioned top={0} left={0} right={0} bottom={0}>
          <stroke-rect
            r={props?.borderRadius ?? 0}
            color={bdColor}
            alpha={bdAlpha}
            line_width={props?.borderWidth ?? 3}
          />
        </positioned>
      )}
      {props.children}
    </stack>
  );
}

function View(props: ViewProps): JSX.Element | null {
  console.log("[AsukaUI]", "View func");
  // let resElement = normalizeChildren(props.children);

  if (props.class || props.className) {
    props = mergeProps(props, { style: tw(props.class || props.className || "") }) as any;
  }

  let resElement =
    props.children ??
    (() => {
      console.log("fallback to sizedbox");
      return <sizedbox w={0} h={0} />;
    })();

  // return for non style
  if (props.style == undefined) {
    return (
      <flex-web
        mainAxisAlignment={JustifyContentMap["flex-start"]}
        crossAxisAlignment={AlignItemsMap["stretch"]}
        mainAxisSize={MainAxisSize.min} // TODO test
      >
        {resElement}
      </flex-web>
    );
  }
  // display none
  if (props.style?.display === "none") {
    return null;
  }

  // container
  const directionObject = DirectionMap[props.style.flexDirection || "column"];

  if (props.style.gap && Array.isArray(resElement)) {
    resElement = resElement.map((item, index) => {
      if (index !== (resElement as JSX.Element[]).length - 1) {
        return (
          <>
            {item}
            <space
              {...(directionObject.direction === Axis.horizontal
                ? { w: props.style!.gap }
                : { h: props.style!.gap })}
            />
          </>
        );
      }
      return item;
    });
  }
  resElement = (
    <flex-web
      {...directionObject}
      mainAxisAlignment={
        JustifyContentMap[props.style.justifyContent || "flex-start"]
      }
      crossAxisAlignment={AlignItemsMap[props.style.alignItems || "stretch"]}
      mainAxisSize={MainAxisSize.min} // TODO test
    >
      {resElement}
    </flex-web>
  );

  // size constrains
  resElement = (
    <constrained
      constraints={Constraints.tightFor({
        w: normalizeScale(props.style.width),
        h: normalizeScale(props.style.height),
      }).adoptBy(
        new Constraints({
          minWidth: normalizeScale(props.style.minWidth),
          maxWidth: normalizeScale(props.style.maxWidth),
          minHeight: normalizeScale(props.style.minHeight),
          maxHeight: normalizeScale(props.style.maxHeight),
        })
      )}
    >
      {resElement}
    </constrained>
  );

  // padding
  const padding = mapPadding(props.style ?? {});
  if (
    padding._up !== 0 ||
    padding._down !== 0 ||
    padding._left !== 0 ||
    padding._right !== 0
  ) {
    resElement = <padding padding={padding}>{resElement}</padding>;
  }

  // border & background
  if (
    props.style.borderWidth !== void 0 ||
    props.style.borderColor !== void 0 ||
    props.style.borderRadius !== void 0 ||
    props.style.backgroundColor !== void 0
  ) {
    // resElement is flex container (single element)
    resElement = (
      <_DecoratedBox
        borderWidth={props.style.borderWidth}
        borderColor={props.style.borderColor}
        borderRadius={props.style.borderRadius}
        backgroundColor={props.style.backgroundColor}
      >
        {resElement}
      </_DecoratedBox>
    );
  }

  // margin
  const margin = mappingMargin(props.style ?? {});
  if (
    margin._up !== 0 ||
    margin._down !== 0 ||
    margin._left !== 0 ||
    margin._right !== 0
  ) {
    resElement = <padding padding={margin}>{resElement}</padding>;
  }

  // use Align(flutter like) to simulate alignSelf(react native like)
  if (props.style?.alignSelf) {
    if (props.style.alignSelf === "stretch") {
      if (directionObject.direction === Axis.horizontal) {
        resElement = (
          <constrained
            constraints={
              new Constraints({
                minHeight: Infinity,
              })
            }
          >
            {resElement}
          </constrained>
        );
      } else {
        resElement = (
          <constrained
            constraints={
              new Constraints({
                minWidth: Infinity,
              })
            }
          >
            {resElement}
          </constrained>
        );
      }
    } else {
      resElement = (
        <align
          {...mapAlignSelf(props.style.alignSelf, directionObject.direction)}
        >
          {resElement}
        </align>
      );
    }
  }

  // flex element
  resElement = (
    <flexible-web flex={props.style.flex ?? 0}>{resElement}</flexible-web>
  );

  return resElement;
}

export default View;
