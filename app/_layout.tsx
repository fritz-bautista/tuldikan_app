import { useColorScheme } from "@/hooks/use-color-scheme";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import { View } from "react-native";
import "react-native-reanimated";

export const unstable_settings = {
  anchor: "(tabs)",
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  const [loaded] = useFonts({
    BearDays: require("../assets/fonts/Bear Days.ttf"),
    "Poppins-Regular": require("../assets/fonts/Poppins-Regular.ttf"),
    "Poppins-Medium": require("../assets/fonts/Poppins-Medium.ttf"),
    "Poppins-Bold": require("../assets/fonts/Poppins-Bold.ttf"),
    "Poppins-Italic": require("../assets/fonts/Poppins-Italic.ttf"),
  });

  // Show empty background while font loads
  if (!loaded) return <View style={{ flex: 1, backgroundColor: "#000" }} />;

  return <Stack screenOptions={{ headerShown: false }} />;
}
