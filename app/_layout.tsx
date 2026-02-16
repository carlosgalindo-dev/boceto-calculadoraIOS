import { globalStyles } from "@/styles/global-style";
import { useFonts } from "expo-font";
import { Slot } from "expo-router";
import { View } from "react-native";

const RootLayout = () => {
  const [loaded] = useFonts({
    SpaceMono: require("../assets/fonts/SpaceMono-Regular.ttf"),
  });

  if (!loaded) {
    return null;
  }

  return (
    <View style={globalStyles.background}>
      <Slot />
    </View>
  );
};
export default RootLayout;
