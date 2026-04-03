import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import {
  FlatList,
  Image,
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

export default function LessonsScreen() {
  const [search, setSearch] = useState("");

  const lessons = [
    { 
      id: "1", 
      title: "Unang Paksa", 
      description: "Ang tula at ang mga sangkap nito",
      icon: "bookmark",
      color: "#3B82F6" 
    },
    { 
      id: "2", 
      title: "Pangalawang Paksa", 
      description: "Paraan sa pagsusulat ng tula at pagtutuldik",
      icon: "pencil",
      color: "#10B981"
    },
  ];

  const filtered = lessons.filter((l) =>
    l.title.toLowerCase().includes(search.toLowerCase())
  );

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
              source={require("../../assets/images/Logos/MgaPaksa.png")} 
              style={styles.headerLogo} 
            />
            <View>
              <Text style={styles.headerTitle}>Mga Aralin</Text>
              <Text style={styles.headerSubtitle}>
                Pumili ng paksang nais mong pag-aralan
              </Text>
            </View>
          </View>
        </View>

        {/* WHITE PANEL */}
        <View style={styles.whitePanel}>
          {/* SEARCH BAR */}
          <View style={styles.searchContainer}>
            <Ionicons name="search" size={20} color="#9CA3AF" style={styles.searchIcon} />
            <TextInput
              placeholder="Hanapin ang Paksa..."
              placeholderTextColor="#9CA3AF"
              style={styles.searchInput}
              value={search}
              onChangeText={setSearch}
            />
          </View>

          {/* LESSON LIST */}
          <FlatList
            data={filtered}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 100 }}
            renderItem={({ item }) => (
              <Pressable
                style={({ pressed }) => [
                  styles.lessonCard,
                  pressed && { transform: [{ scale: 0.98 }], opacity: 0.9 }
                ]}
                onPress={() => router.push(`/lessons/${item.id}`)}
              >
                <View style={[styles.accentBar, { backgroundColor: item.color }]} />
                <View style={styles.cardInfo}>
                  <Text style={styles.lessonTitle}>{item.title}</Text>
                  <Text style={styles.lessonDesc} numberOfLines={2}>
                    {item.description}
                  </Text>
                </View>
                <View style={styles.arrowCircle}>
                  <Ionicons name="chevron-forward" size={18} color="#9CA3AF" />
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
  overlay: { ...StyleSheet.absoluteFillObject, backgroundColor: "rgba(58, 134, 255, 0.85)" },

  /* HEADER */
  header: {
    paddingTop: 50,
    paddingBottom: 60,
    paddingHorizontal: 24,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.2)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  headerContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 15,
  },
  headerLogo: {
    width: 100,
    height: 100,
    resizeMode: "contain",
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "800",
    color: "#fff",
    letterSpacing: -0.5,
  },
  headerSubtitle: {
    fontSize: 12,
    color: "rgba(255,255,255,0.9)",
    width: 200,
    lineHeight: 18,
  },

  /* PANEL */
  whitePanel: {
    flex: 1,
    backgroundColor: "#F9FAFB",
    borderTopLeftRadius: 36,
    borderTopRightRadius: 36,
    marginTop: -30,
    paddingHorizontal: 24,
    paddingTop: 30,
  },

  /* SEARCH */
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF",
    borderRadius: 20,
    paddingHorizontal: 15,
    marginBottom: 25,
    // Shadow
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
    borderWidth: 1,
    borderColor: "#F3F4F6",
  },
  searchIcon: { marginRight: 10 },
  searchInput: {
    flex: 1,
    paddingVertical: 15,
    fontSize: 15,
    color: "#1F2937",
    fontWeight: "500",
  },

  /* LESSON CARD */
  lessonCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF",
    borderRadius: 24,
    padding: 16,
    marginBottom: 16,
    // Premium Shadow
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  accentBar: {
    width: 6,
    height: "100%",
    borderRadius: 10,
    marginRight: 15,
  },
  cardInfo: {
    flex: 1,
  },
  lessonTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 4,
  },
  lessonDesc: {
    fontSize: 14,
    color: "#6B7280",
    lineHeight: 20,
  },
  arrowCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#F3F4F6",
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 10,
  },

  /* BOTTOM BUTTON */
  bottomFade: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 24,
    paddingBottom: 30,
    backgroundColor: 'rgba(249, 250, 251, 0.9)', // Match panel background
  },
  backButton: {
    backgroundColor: "#1F2937",
    paddingVertical: 18,
    borderRadius: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 5,
  },
  backText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#FFF",
  },
});