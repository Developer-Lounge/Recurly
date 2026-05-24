import { Tabs } from "expo-router";
import "@/global.css";

export default function TabsLayout() {
  return (
    <Tabs initialRouteName="index" screenOptions={{ headerShown: false }} />
  );
}
