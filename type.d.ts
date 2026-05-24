import type { ImageSourcePropType } from "react-native";

declare global {
    interface TabIconProps {
        focused: boolean;
        unfocused: ImageSourcePropType;
    }
}

export {}