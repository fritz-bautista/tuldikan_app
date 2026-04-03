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

export default function HomeScreen() {
  const animValues = useRef([
    new Animated.Value(0),
    new Animated.Value(0),
    new Animated.Value(0),
    new Animated.Value(0),
  ]).current;

  const headerAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Header animation
    Animated.timing(headerAnim, {
      toValue: 1,
      duration: 600,
      easing: Easing.out(Easing.ease),
      useNativeDriver: true,
    }).start();

    // Cards stagger animation
    Animated.stagger(
      120,
      animValues.map((val) =>
        Animated.timing(val, {
          toValue: 1,
          duration: 550,
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        })
      )
    ).start();
  }, []);

  const animatedStyle = (i: number) => ({
    opacity: animValues[i],
    transform: [
      {
        translateY: animValues[i].interpolate({
          inputRange: [0, 1],
          outputRange: [20, 0],
        }),
      },
    ],
  });

  const headerStyle = {
    opacity: headerAnim,
    transform: [
      {
        translateY: headerAnim.interpolate({
          inputRange: [0, 1],
          outputRange: [-20, 0],
        }),
      },
    ],
  };

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <Animated.View style={headerStyle}>
        <ImageBackground
          source={require("../../assets/images/Background.png")}
          style={styles.headerBg}
          resizeMode="cover"
        >
          <View style={styles.header}>
            <Image source={require("../../assets/images/Logo.png")} style={{ width: 250, height: 160, paddingTop: 20 }} />
          </View>
        </ImageBackground>
      </Animated.View>

      {/* BIG CARD */}
      <Animated.View style={[animatedStyle(0), { paddingTop: 20, paddingLeft: 20, paddingRight: 20 }]}>
        <Pressable
          style={[styles.card, styles.bigCard]}
          onPress={() => router.push("/pages/lessons")}
        >
          <View style={styles.buttonBig}>
            <Text style={styles.cardTitle}>Mga Paksa</Text>
          </View>

          <Image
            source={require("../../assets/images/Logos/MgaPaksa.png")}
            style={[styles.cardIcon, styles.bigIcon]}
          />

          <Text style={styles.cardTitle1}>
            Handa na ba kayong matuto?
          </Text>
        </Pressable>
      </Animated.View>

      {/* ROW – TWO CARDS */}
      <View style={styles.row}>
        <Animated.View style={[styles.flex1, animatedStyle(1), { paddingLeft: 20 }]}>
          <Pressable
            style={[styles.card, styles.mediumCard1]}
            onPress={() => router.push("/pages/game")}
          >
            <Image
              source={require("../../assets/images/Logos/MgaLaro.png")}
              style={[styles.cardIcon, styles.mediumIcon1]}
            />
            <View style={styles.buttonBig2}>
              <Text style={styles.cardTitle3}>Mga Laro</Text>
            </View>
          </Pressable>
        </Animated.View>

        <Animated.View style={[styles.flex2, animatedStyle(2), { paddingRight: 20 }]}>
          <Pressable
            style={[styles.card, styles.mediumCard2]}
            onPress={() => router.push("/pages/dictionary")}
          >
            <Image
              source={require("../../assets/images/Logos/Diksyonaryo.png")}
              style={[styles.cardIcon, styles.mediumIcon2]}
            />
            <View style={styles.buttonBig3}>
              <Text style={styles.cardTitle3}>Diksyonaryo</Text>
            </View>
          </Pressable>
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
  },

  /* HEADER */
  headerBg: {
    paddingTop: 40,
    paddingBottom: 20,
    overflow: "hidden",
    marginBottom: 10,
    height: 230,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    paddingHorizontal: 20,
  },

  welcomeText: {
    fontFamily: "Poppins",
    fontSize: 20,
    fontWeight: "600",
    color: "#fff",
    letterSpacing: -1,
  },

  accountCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#ffffff",
    borderColor: "#c9c9c9",
    borderWidth: 2,
    justifyContent: "center",
    alignItems: "center",
  },

  accountInitial: {
    fontSize: 18,
    fontWeight: "600",
  },

  /* CARD BASE */
  card: {
    fontFamily: "Poppins-Medium",
    backgroundColor: "#fff",
    borderRadius: 24,
    padding: 20,
    elevation: 8,
    marginBottom: 16,
    overflow: "hidden",
  },

  /* CARD TYPES */
  bigCard: {
    height: 250,
    justifyContent: "center",
    backgroundColor: "#3a86ff",
    padding: 20,
  },

  mediumCard1: {
    height: 210,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#ffbe0b",
  },

  mediumCard2: {
    height: 210,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#ff006e",
  },

  /* ROW */
  row: {
    flexDirection: "row",
    gap: 14,
  },

  flex1: { flex: 1 },
  flex2: { flex: 1.3 },

  /* ICONS */
  cardIcon: {
    resizeMode: "contain",
    marginBottom: 10,
  },

  bigIcon: {
    position: "absolute",
    left: 100,
    top: 0,
    width: 260,
    height: 260,
  },

  mediumIcon1: {
    width: 130,
    height: 130,
  },

  mediumIcon2: {
    width: 130,
    height: 130,
  },

  /* TEXT */
  cardTitle1: {
    fontFamily: "Poppins-Medium",
    position: "absolute",
    top: 30,
    left: 20,
    fontSize: 14,
    fontWeight: "600",
    width: 170,
    lineHeight: 20,
    letterSpacing: -1,
    color: "#fff",
  },

  cardTitle: {
    fontFamily: "Poppins-Medium",
    fontSize: 15,
    fontWeight: "600",
    letterSpacing: -1,
  },

  cardTitle3: {
    fontFamily: "Poppins-Medium",
    fontSize: 13,
    fontWeight: "600",
    letterSpacing: -1,
  },

  /* BUTTONS */
  buttonBig: {
    position: "absolute",
    right: 30,
    bottom: 20,
    width: 160,
    height: 50,
    backgroundColor: "#FFF",
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1,
  },

  buttonBig2: {
    width: 130,
    height: 45,
    backgroundColor: "#FFF",
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
  },

  buttonBig3: {
    width: 160,
    height: 45,
    backgroundColor: "#FFF",
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
  },
});
