import Image from "../native/Image";
import Text from "../native/Text";
import View from "../native/View";

const MenuItemTW = (props: { title: string; description: string }) => {
  return (
    <View className="flex-row justify-between items-center py-3 px-5 rounded-4 bg-grey-650">
      <View className="flex-col justify-center items-start p-0">
        <Text className="text-4xl leading-[42px]">{props.title}</Text>
        <Text className="text-[32px] leading-10 text-white-400">{props.description}</Text>
      </View>
      <View className="w-4.5 h-4.5">
        <Image source="menu_item_arrow.png" />
      </View>
    </View>
  );
};
export default MenuItemTW;
