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
    { id: "1", title: "Unang Paksa", description: "Ang tula at ang mga sangkap nito" },
    { id: "2", title: "Pangalawang Paksa", description: "Paraan sa pagsusulat ng tula..." },
  ];

  const filtered = lessons.filter((l) =>
    l.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <ImageBackground
      source={require("../../assets/images/Background.png")}
      style={styles.bg}
      resizeMode="cover"
    >
      {/* HEADER */}
      <View style={styles.header}>
        <Image source={require("../../assets/images/Logos/MgaPaksa.png")} style={{ width: 100, height: 100, marginBottom: 12 }} />
        <View style={styles.headerTextContainer}>
          <Text style={styles.headerTitle}>Mga Aralin</Text>
          <Text style={styles.headerSubtitle}>
            Pumili ng paksang nais mong pag-aralan
          </Text>
        </View>
      </View>

      {/* CONTENT */}
      <View style={styles.whitePanel}>
        {/* SEARCH */}
        <TextInput
          placeholder="Hanapin ang Paksa"
          placeholderTextColor="#777"
          style={styles.searchInput}
          value={search}
          onChangeText={setSearch}
        />

        {/* LESSON CARDS */}
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 20 }}
          renderItem={({ item }) => (
            <Pressable
              style={styles.lessonCard}
              onPress={() => router.push(`/lessons/${item.id}`)}
            >
              <Text style={styles.lessonTitle}>{item.title}</Text>
              <Text style={styles.lessonDesc}>{item.description}</Text>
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
    display: "flex",
    flexDirection: "row",
    paddingTop: 70,
    paddingBottom: 20,
    alignItems: "center",
    backgroundColor: "#3a86ff",
    justifyContent: "center",
  },

  headerTextContainer: {
    marginLeft: 16,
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
    width: 240,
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

  /* SEARCH */
  searchInput: {
    backgroundColor: "#F4F4F4",
    borderRadius: 24,
    paddingHorizontal: 20,
    paddingVertical: 14,
    fontFamily: "Poppins",
    fontSize: 15,
    letterSpacing: -0.3,
    marginBottom: 22,
    borderWidth: 2,
    borderColor: "#c4c4c4",
  },

  /* LESSON CARD */
  lessonCard: {
    backgroundColor: "#fff",
    borderRadius: 24,
    padding: 20,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: "#c4c4c4",
    elevation: 6,
  },

  lessonTitle: {
    fontFamily: "Poppins",
    fontSize: 20,
    fontWeight: "600",
    color: "#000000",
    letterSpacing: -0.8,
    lineHeight: 24,
    marginBottom: 4,
  },

  lessonDesc: {
    fontFamily: "Poppins",
    fontSize: 14,
    fontWeight: "400",
    color: "#222",
    letterSpacing: -0.3,
    lineHeight: 20,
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
    color: "#000000",
    letterSpacing: -0.5,
  },
});
