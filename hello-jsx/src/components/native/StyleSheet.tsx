import { ImageStyle } from "./Image";
import { TextStyle } from "./Text";
import { ViewStyle } from "./View";

abstract class StyleSheet {
  static create<T extends Record<string, ViewStyle & TextStyle & ImageStyle>>(style: T): T {
    return style;
  }
}
export default StyleSheet;