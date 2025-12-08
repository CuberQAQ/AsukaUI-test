// import type {JSX} from "@cuberqaq/asuka-ui/jsx-runtime"
import * as hmUI from "@zos/ui";
import {
  AsukaUI,
  Color,
  LayoutManagerFactory,
  MainAxisAlignment,
  EdgeInsets,
  Alignment,
  type WidgetFactory,
  CrossAxisAlignment,
  StackFit,
} from "@cuberqaq/asuka-ui";
import { NativeBindingsFactory, platform } from "@cuberqaq/asuka-ui/zeppos";
import { render } from "@cuberqaq/asuka-ui/solid";

import { px } from "@zos/utils";
import View from "./components/native/View";
import Text from "./components/native/Text";
import Menu from "./components/Menu";
const asuka = new AsukaUI(platform);

Page({
  build() {
    asuka.registerNodeFactory(NativeBindingsFactory);
    asuka.registerNodeFactory(LayoutManagerFactory);

    const floatLayer = hmUI.createWidget(
      hmUI.widget.VIEW_CONTAINER,
      {}
    ) as unknown as WidgetFactory;

    const bgMap = hmUI.createWidget(hmUI.widget.IMG, {
      src: "bg_map.png",
      x: px(0),
      y: px(0),
      w: px(480),
      h: px(480),
    });

    const menuView = asuka.mountView(hmUI, {
      size: {
        w: px(340),
        h: px(420),
      },
      offset: {
        x: px(70),
        y: px(60),
      }
    });
    render(Menu, menuView);
    asuka.refreshSync();
  },
});



function App() {
  return (
    <View
      style={{
        justifyContent: "flex-start",
        alignItems: "center",
        backgroundColor: "darkgrey",
      }}
    >
      <View
        style={{
          height: 100,
          width: 300,
        }}
      >
        <text text="Hello" />
      </View>
      <View
        style={{
          height: 100,
          width: 300,
        }}
      >
        <text text="AsukaUI" color={Color.blue} text_size={px(50)} />
      </View>
      <View
        style={{
          height: 100,
          width: 300,
          backgroundColor: Color.lighten(Color.blue, 0.5),
          borderRadius: 20,
          borderColor: Color.blue,
          justifyContent: "center",
        }}
      >
        <Text
          style={{
            color: "red",
            textTransform: "uppercase",
          }}
        >
          Ciallo!!
        </Text>
      </View>
    </View>
  );
}
function App2() {
  return (
    <>
      <padding
        p={EdgeInsets.symmetric({ horizontal: px(50), vertical: px(30) })}
      >
        <stack>
          <fill-rect color={0x888888} r={20} />
          <vstack>
            <text text="测试页面" />
            <space h={20} />
            <Item />
            <space h={20} />
            <Item />
          </vstack>
        </stack>
      </padding>
      {false}
      {null}
      {3}
      {{}}
      {"awa"}
      <padding
        p={EdgeInsets.symmetric({ horizontal: px(50), vertical: px(30) })}
      >
        <stack>
          <fill-rect color={0x888888} r={20} />
          <vstack>
            <text text="测试页面" />
            <space h={20} />
            <Item />
            <space h={20} />
            <Item />
          </vstack>
        </stack>
      </padding>
      <View
        style={{
          padding: 3,
          backgroundColor: "aqua",
        }}
      ></View>
    </>
  );
}

function Item() {
  return (
    <padding p={EdgeInsets.all(10)}>
      <sized-box h={100}>
        <stack fit={StackFit.passthrough}>
          <fill-rect color={0x666666} r={15} />
          <ItemSub />
        </stack>
      </sized-box>
    </padding>
  );
}

function ItemSub() {
  return (
    <padding p={EdgeInsets.all(5)}>
      <row crossAxisAlignment={CrossAxisAlignment.center}>
        <circle color={Color.white} r={25} w={50} h={50} />
        <space w={10} />
        <flexible flex={1}>
          <column crossAxisAlignment={CrossAxisAlignment.stretch}>
            <text
              text="Title"
              color={Color.white}
              text_size={36}
              align_v={hmUI.align.LEFT}
            />
            <space h={5} />
            <text
              text="Title"
              color={Color.lightGray}
              text_size={24}
              align_v={hmUI.align.LEFT}
            />
          </column>
        </flexible>
      </row>
    </padding>
  );
}
