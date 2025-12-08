import Image from "../native/Image";
import StyleSheet from "../native/StyleSheet";
import Text from "../native/Text";
import View from "../native/View";

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderRadius: 30,
    backgroundColor: "rgba(38, 38, 38, 0.5)",
  },
  textContainer: {
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    padding: 0,
  },
  title: {
    fontSize: 36,
    lineHeight: 42,
  },
  description: {
    fontSize: 32,
    lineHeight: 40,
    color: "rgba(255, 255, 255, 0.6)",
  },
});

const MenuItem = (props: { title: string; description: string }) => {
  return (
    <View style={styles.container}>
      <View style={styles.textContainer}>
        <Text style={styles.title}>{props.title}</Text>
        <Text style={styles.description}>{props.description}</Text>
      </View>
      <Image source="menu_item_arrow.png" />
    </View>
  );
};
export default MenuItem;
