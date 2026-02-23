import { router } from "expo-router";
import { Image, ImageBackground, Pressable, StyleSheet, Text, View } from "react-native";

export default function StartScreen() {
  return (
    <ImageBackground
      source={require("@/assets/images/Background.png")}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.container}>
        
        {/* ⬇️ Your Logo Here */}
        <Image
          source={require("@/assets/images/Logo.png")}
          style={styles.logo}
          resizeMode="contain"
        />

        <Pressable style={styles.button} onPress={() => router.push("/home")}>
          <Text style={styles.buttonText}>Start</Text>
        </Pressable>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: "100%",
    height: "100%",
  },
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    gap: 40, // spacing between logo and button
  },

  // 🖼️ Logo style
  logo: {
    width: 400,
    height: 100,
  },

  button: {
    backgroundColor: "#fff",
    paddingHorizontal: 40,
    paddingVertical: 20,
    borderRadius: 20,
    opacity: 0.9,
  },
  buttonText: {
    color: "#003275",
    fontSize: 28,
    fontFamily: "BearDays",
  },
});
