import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
    Dimensions,
    FlatList,
    ImageBackground,
    Pressable,
    StyleSheet,
    Text,
    View,
} from "react-native";
import RenderHtml from "react-native-render-html";

const SCREEN_WIDTH = Dimensions.get("window").width;

export default function NotesScreen() {
  const router = useRouter();
  const [notes, setNotes] = useState<any[]>([]);
  const [deleteMode, setDeleteMode] = useState(false);
  const STORAGE_KEY = "user_notes";

  useEffect(() => {
    const loadNotes = async () => {
      const data = await AsyncStorage.getItem(STORAGE_KEY);
      if (data) setNotes(JSON.parse(data));
    };
    loadNotes();
  }, []);

  const createNewNote = async () => {
    const newId = Date.now().toString(); // simple unique ID
    const newNote = {
      id: newId,
      title: "",
      content: "",
    };
    const updatedNotes = [newNote, ...notes];
    setNotes(updatedNotes);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedNotes));
    router.push(`/note/${newId}`);
  };

  const deleteNote = async (id: string) => {
    const filtered = notes.filter((n) => n.id !== id);
    setNotes(filtered);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  };

  const openNote = (id: string) => {
    router.push(`/note/${id}`);
  };

  return (
    <ImageBackground
      source={require("../../assets/images/Background.png")}
      style={styles.bg}
      resizeMode="cover"
    >
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Talâan</Text>

        <View style={styles.headerButtons}>
          <Pressable
            style={styles.newButton}
            onPress={createNewNote}
          >
            <Text style={styles.newButtonText}>+ New Note</Text>
          </Pressable>

          <Pressable
            style={styles.deleteModeButton}
            onPress={() => setDeleteMode(!deleteMode)}
          >
            <Text style={styles.deleteModeText}>
              {deleteMode ? "Done" : "Delete Mode"}
            </Text>
          </Pressable>
        </View>
      </View>

      <View style={styles.whitePanel}>
        <FlatList
          data={notes}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingBottom: 30 }}
          renderItem={({ item }) => (
            <Pressable
              style={styles.noteCard}
              onPress={() => openNote(item.id)}
            >
              <Text style={styles.noteTitle}>{item.title || "Untitled"}</Text>

              <RenderHtml
                contentWidth={SCREEN_WIDTH - 60}
                source={{ html: item.content || "<p>Empty note</p>" }}
                tagsStyles={{
                  p: { fontFamily: "Poppins", fontSize: 16, color: "#222" },
                  strong: { fontWeight: "700" },
                  em: { fontStyle: "italic" },
                }}
                baseStyle={{ marginTop: 4 }}
              />

              {deleteMode && (
                <Pressable
                  style={styles.deleteButton}
                  onPress={() => deleteNote(item.id)}
                >
                  <Text style={styles.deleteText}>Delete</Text>
                </Pressable>
              )}
            </Pressable>
          )}
        />
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1 },

  header: {
    paddingTop: 70,
    paddingBottom: 40,
    paddingHorizontal: 24,
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.15)",
  },
  headerTitle: {
    fontFamily: "Poppins",
    fontSize: 38,
    fontWeight: "700",
    color: "#fff",
  },

  headerButtons: {
    paddingTop: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  newButton: {
    backgroundColor: "#003275",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 24,
    marginRight: 12,
  },
  newButtonText: {
    color: "#fff",
    fontFamily: "Poppins",
    fontWeight: "600",
  },

  deleteModeButton: {
    backgroundColor: "#ff4d4d",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 24,
  },
  deleteModeText: { color: "#fff", fontWeight: "600", fontFamily: "Poppins" },

  whitePanel: {
    flex: 1,
    backgroundColor: "#FFFFFF",

    marginTop: -20,
    paddingTop: 28,
    paddingHorizontal: 24,
  },

  noteCard: {
    backgroundColor: "#f4f4f4",
    borderRadius: 24,
    padding: 20,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: "#c4c4c4",
    elevation: 4,
  },

  noteTitle: {
    fontFamily: "Poppins",
    fontSize: 20,
    fontWeight: "600",
    color: "#000000",
    marginBottom: 8,
  },

  deleteButton: {
    marginTop: 10,
    backgroundColor: "#ff4d4d",
    paddingVertical: 12,
    borderRadius: 20,
    alignItems: "center",
  },
  deleteText: {
    color: "#fff",
    fontFamily: "Poppins",
    fontWeight: "600",
    fontSize: 16,
  },
});
