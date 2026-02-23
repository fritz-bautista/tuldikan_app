import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  FlatList,
  Image,
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

const games = [
  { id: "game1", name: "2 Pics 1 Word" },
  { id: "game2", name: "Guess the Definition" },
  { id: "game3", name: "Guess the Image" },
];

export default function GameScreen() {
  const router = useRouter();
  const [unlockedLevels, setUnlockedLevels] = useState<{
    [key: string]: number;
  }>({
    game1: 1,
    game2: 1,
    game3: 1,
  });
  type GameID = "game1" | "game2" | "game3";

  const getGameLevelPath = (id: GameID) =>
    id === "game1"
      ? "/game/game1/level"
      : id === "game2"
        ? "/game/game2/level"
        : "/game/game3/level";



  useEffect(() => {
    AsyncStorage.getItem("unlockedLevels").then((data) => {
      if (data) setUnlockedLevels(JSON.parse(data));
    });
  }, []);

  return (
    <ImageBackground
      source={require("../../assets/images/Background.png")}
      style={styles.bg}
      resizeMode="cover"
    >
      {/* HEADER */}
      <View style={styles.header}>
        <Image source={require("../../assets/images/Logos/Diksyonaryo.png")} style={{ width: 150, height: 150, marginBottom: 1 }} />

        <Text style={styles.headerTitle}>Mga Laro</Text>
        <Text style={styles.headerSubtitle}>
          Pumili ng larong nais mong laruin
        </Text>
      </View>

      {/* CONTENT */}
      <View style={styles.whitePanel}>
        <FlatList
          data={games}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 20 }}
          renderItem={({ item }) => (
            <Pressable
              style={styles.gameCard}
              onPress={() => router.push(getGameLevelPath(item.id as GameID))}
            >
              <Text style={styles.gameTitle}>{item.name}</Text>
            </Pressable>
          )}
        />

        {/* BACK */}
        <Pressable
          style={styles.backButton}
          onPress={() => router.push("/home")}
        >
          <Text style={styles.backText}>Bumalik</Text>
        </Pressable>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: {
    flex: 1,
  },

  /* HEADER */
  header: {
    paddingTop: 80,
    paddingBottom: 40,
    alignItems: "center",
    backgroundColor: "#ffbe0b",
  },

  headerTitle: {
    fontFamily: "Poppins",
    fontSize: 28,
    fontWeight: "700",
    color: "#fff",
    letterSpacing: -1,
    lineHeight: 32,
  },

  headerSubtitle: {
    marginTop: 6,
    fontFamily: "Poppins",
    fontSize: 14,
    fontWeight: "500",
    color: "rgba(255,255,255,0.9)",
    letterSpacing: -0.3,
  },

  /* PANEL */
  whitePanel: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingTop: 28,
    paddingHorizontal: 24,
  },

  /* GAME CARD */
  gameCard: {
    backgroundColor: "#fff",
    borderRadius: 24,
    padding: 20,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: "#c4c4c4",
    elevation: 6,
  },

  gameTitle: {
    fontFamily: "Poppins",
    fontSize: 20,
    fontWeight: "600",
    color: "#000",
    letterSpacing: -0.8,
    marginBottom: 4,
  },

  gameDesc: {
    fontFamily: "Poppins",
    fontSize: 14,
    color: "#222",
    letterSpacing: -0.3,
  },

  /* BACK BUTTON */
  backButton: {
    backgroundColor: "#fff",
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: "center",
    marginTop: 24,
    marginBottom: 32,
    borderColor: "#c4c4c4",
    borderWidth: 2,
  },

  backText: {
    fontFamily: "Poppins",
    fontSize: 18,
    fontWeight: "600",
    color: "#000",
    letterSpacing: -0.5,
  },
});
