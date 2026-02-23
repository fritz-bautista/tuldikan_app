import { useLocalSearchParams, useRouter } from "expo-router";
import {
  Image,
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { dictionaryImages } from "../../constants/dictionaryImages";

export default function DictionaryDetail() {
  const router = useRouter();
  const { word, tuldik, meaning, example } = useLocalSearchParams<{
    word: string;
    tuldik: string;
    meaning: string;
    example: string;
  }>();

  const image = dictionaryImages[tuldik];

  return (
    <ImageBackground
      source={require("../../assets/images/Background.png")}
      style={styles.bg}
      resizeMode="cover"
    >
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{tuldik}</Text>
        <Text style={styles.headerSubtitle}>Kahulugan at Halimbawa</Text>
      </View>

      {/* CONTENT */}
      <View style={styles.whitePanel}>
        {/* IMAGE */}
        {image ? (
          <Image source={image} style={styles.image} />
        ) : (
          <Text style={styles.noImage}>Walang larawan</Text>
        )}

        {/* MEANING */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Kahulugan</Text>
          <Text style={styles.meaning}>{meaning}</Text>
        </View>

        {/* EXAMPLE */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Halimbawa</Text>
          <Text style={styles.example}>{example}</Text>
        </View>

        {/* BACK BUTTON */}
        <Pressable style={styles.backButton} onPress={() => router.back()}>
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
    paddingTop: 50,
    paddingBottom: 24,
    backgroundColor: "#3a86ff",
    alignItems: "center",
  },

  headerTitle: {
    fontFamily: "Poppins",
    fontSize: 30,
    fontWeight: "700",
    color: "#fff",
    letterSpacing: -1,
  },

  headerSubtitle: {
    marginTop: 6,
    fontFamily: "Poppins",
    fontSize: 14,
    fontWeight: "500",
    color: "rgba(255,255,255,0.9)",
  },

  /* PANEL */
  whitePanel: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingTop: 28,
    paddingHorizontal: 24,
  },

  /* IMAGE */
  image: {
    width: "100%",
    height: 260,
    resizeMode: "contain",
    marginBottom: 24,
  },

  noImage: {
    fontFamily: "Poppins",
    fontStyle: "italic",
    color: "#888",
    marginBottom: 24,
    textAlign: "center",
  },

  /* CARD */
  card: {
    backgroundColor: "#fff",
    borderRadius: 24,
    padding: 20,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: "#c4c4c4",
    elevation: 6,
  },

  sectionTitle: {
    fontFamily: "Poppins",
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
  },

  meaning: {
    fontFamily: "Poppins",
    fontSize: 15,
    lineHeight: 22,
    color: "#222",
  },

  example: {
    fontFamily: "Poppins",
    fontSize: 14,
    fontStyle: "italic",
    lineHeight: 20,
    color: "#555",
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
