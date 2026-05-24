import { Tabs } from "expo-router";
import "@/global.css";

// export default function TabsLayout() {
//   return (
//     <Tabs initialRouteName="index" screenOptions={{ headerShown: false }} />
//   );
// }

const TabsLayout = () => (
    <Tabs screenOptions={{ headerShown: false }} >
        <Tabs.Screen name="index" options={{ title: "Home" }} />
        <Tabs.Screen name="subscriptions" options={{ title: "Subscriptions" }} />
        <Tabs.Screen name="insights" options={{ title: "Insights" }} />
        <Tabs.Screen name="settings" options={{ title: "Settings" }} />
        <Tabs.Screen name="subscriptions/[id]" options={{ href: null }} />

    </Tabs>
)

export default TabsLayout;