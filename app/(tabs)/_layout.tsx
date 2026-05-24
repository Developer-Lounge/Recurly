import { Tabs } from "expo-router";
import "@/global.css";
import { tabs } from "@/constants/data";
import { View } from "react-native";
import clsx from "clsx";
import { Image } from "expo-image";

// export default function TabsLayout() {
//   return (
//     <Tabs initialRouteName="index" screenOptions={{ headerShown: false }} />
//   );
// }

type TabIconProps = { focused?: boolean; icon: any };

const TabIcon = ({ focused, icon }: TabIconProps) => {
    return (
        <View className="tabs-icon">
            <View className={clsx('tabs-pill', focused && 'tabs-active')}>
                <Image source={icon} className="tabs-glyph" />
            </View>
        </View>
    );
};

const TabsLayout = () => {
    return (
        <Tabs screenOptions={{ headerShown: false }}>
            {tabs.map((tab) => (
                <Tabs.Screen
                    key={tab.name}
                    name={tab.name}
                    options={{
                        title: tab.title,
                        tabBarIcon: ({ focused }) => (<TabIcon focused={focused} icon={tab.icon} />),
                    }}
                />
            ))}
        </Tabs>
    );
};

export default TabsLayout;