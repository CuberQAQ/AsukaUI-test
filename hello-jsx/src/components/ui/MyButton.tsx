import { px } from "@zos/utils";
import { createSignal } from "@cuberqaq/asuka-ui/solid";
import { Color } from "@cuberqaq/asuka-ui";

const MyButton = () => {
  let [changed, setChanged] = createSignal(false);
  return (
    <button
      text={changed() ? "changed" : "pressme"}
      text_size={px(36)}
      nc={Color.rgb(0, 0, 255)}
      pc={Color.rgb(0, 0, 160)}
      w={300}
      h={80}
      r={40}
      onClick={() => setChanged((x) => !x)}
    />
  );
};

export default MyButton;
