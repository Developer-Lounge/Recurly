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
    </Tabs>
)

export default TabsLayout;