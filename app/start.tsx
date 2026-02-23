import { router } from "expo-router";
import { useEffect, useRef } from "react";
import {
  Animated,
  Easing,
  Image,
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function StartScreen() {
  // Animation value starts off-screen (left)
  const slideAnim = useRef(new Animated.Value(-300)).current;

  useEffect(() => {
    Animated.timing(slideAnim, {
      toValue: 0,          // move to center
      duration: 900,       // speed
      easing: Easing.out(Easing.exp),
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <ImageBackground
      source={require("../assets/images/Background.png")}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.container}>
        
        {/* Animated Logo */}
        <Animated.View style={{ transform: [{ translateX: slideAnim }] }}>
          <Image
            source={require("../assets/images/Logo.png")}
            style={styles.logo}
          />
        </Animated.View>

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
  },
  logo: {
    width: 250,
    height: 250,
    marginBottom: 40,
    resizeMode: "contain",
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
