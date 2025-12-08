import StyleSheet from "./native/StyleSheet";
import View from "./native/View";
import MenuItem from "./ui/MenuItem";
import MenuItemTW from "./ui/MenuItemTW";

const style = StyleSheet.create({
  container: {
    borderRadius: 45,
    backgroundColor: "rgba(136, 136, 136, 0.7)",
    padding: 15,
    gap: 10,
  },
});

const Menu = () => {
  return (
    <View style={style.container}>
      <MenuItem title="探索" description="搜索附近兴趣点" />
      <MenuItem title="标记" description="地图选点导航" />
      <MenuItem title="轨迹" description="系统轨迹导航" />
    </View>
  );
};
export default Menu;
