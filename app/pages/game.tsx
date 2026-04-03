import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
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
  { 
    id: "game1", 
    name: "2 Larawan 1 Salita", 
    desc: "Pag-isahin ang dalawang larawan upang mabuo ang salita.",
    icon: "images",
    color: "#FF595E", // Red-pink
    path: "/game/game1/level" 
  },
  { 
    id: "game2", 
    name: "Tuldikang Depinisyon", 
    desc: "Tukuyin ang tamang kahulugan ng salitang may tuldik.",
    icon: "book",
    color: "#FFCA3A", // Yellow
    path: "/game/game2/level"
  },
  { 
    id: "game3", 
    name: "Hularawan", 
    desc: "Piliin ang tamang larawan na tumutugma sa salita.",
    icon: "help-circle",
    color: "#1982C4", // Blue
    path: "/game/game3/level"
  },
];

export default function GameScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <ImageBackground
        source={require("../../assets/images/Background.png")}
        style={styles.bg}
        resizeMode="cover"
      >
        <View style={styles.overlay} />

        {/* HEADER SECTION */}
        <View style={styles.header}>
          <Pressable style={styles.iconButton} onPress={() => router.back()}>
            <Ionicons name="chevron-back" size={24} color="#fff" />
          </Pressable>
          
          <View style={styles.headerContent}>
            <Image 
              source={require("../../assets/images/Logos/Diksyonaryo.png")} 
              style={styles.headerLogo} 
            />
            <View>
              <Text style={styles.headerTitle}>Mga Laro</Text>
              <Text style={styles.headerSubtitle}>Subukin ang iyong galing!</Text>
            </View>
          </View>
        </View>

        {/* WHITE PANEL */}
        <View style={styles.whitePanel}>
          <FlatList
            data={games}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 120, paddingTop: 10 }}
            renderItem={({ item }) => (
              <Pressable
                style={({ pressed }) => [
                  styles.gameCard,
                  { borderLeftColor: item.color },
                  pressed && { transform: [{ scale: 0.97 }], backgroundColor: "#F1F5F9" }
                ]}
                onPress={() => router.push(item.path as any)}
              >
                <View style={[styles.iconContainer, { backgroundColor: item.color }]}>
                  <Ionicons name={item.icon as any} size={32} color="#fff" />
                </View>

                <View style={styles.cardTextContainer}>
                  <Text style={styles.gameTitle}>{item.name}</Text>
                  <Text style={styles.gameDesc}>{item.desc}</Text>
                </View>

                <View style={styles.playBadge}>
                  <Text style={styles.playText}>LARUIN</Text>
                  <Ionicons name="play-circle" size={16} color={item.color} />
                </View>
              </Pressable>
            )}
          />
        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000" },
  bg: { flex: 1 },
  overlay: { 
    ...StyleSheet.absoluteFillObject, 
    backgroundColor: "rgba(255, 190, 11, 0.92)" // Solid yellow vibe
  },

  /* HEADER */
  header: {
    paddingTop: 50,
    paddingBottom: 50,
    paddingHorizontal: 24,
  },
  iconButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "rgba(255,255,255,0.3)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  headerContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  headerLogo: {
    width: 85,
    height: 85,
    resizeMode: "contain",
  },
  headerTitle: {
    fontSize: 30,
    fontWeight: "900",
    color: "#fff",
    letterSpacing: -1,
  },
  headerSubtitle: {
    fontSize: 12,
    color: "rgba(255,255,255,0.95)",
    fontWeight: "600",
  },

  /* PANEL */
  whitePanel: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    marginTop: -30,
    paddingHorizontal: 20,
    paddingTop: 25,
  },

  /* GAME CARD */
  gameCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 24,
    padding: 16,
    marginBottom: 16,
    borderLeftWidth: 8, // Thicker accent bar
    // Modern Shadow
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },
  cardTextContainer: {
    flex: 1,
    paddingRight: 5,
  },
  gameTitle: {
    fontSize: 19,
    fontWeight: "800",
    color: "#0F172A",
    marginBottom: 4,
  },
  gameDesc: {
    fontSize: 13,
    color: "#64748B",
    lineHeight: 18,
  },
  playBadge: {
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
    paddingLeft: 10,
  },
  playText: {
    fontSize: 10,
    fontWeight: "900",
    color: "#94A3B8",
  },

  /* FOOTER */
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 24,
    backgroundColor: "rgba(248, 250, 252, 0.95)",
    borderTopWidth: 1,
    borderTopColor: "#E2E8F0",
  },
  backButton: {
    flexDirection: "row",
    backgroundColor: "#1E293B",
    paddingVertical: 18,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 6,
  },
  backText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
});