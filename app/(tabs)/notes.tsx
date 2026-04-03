import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect, useRouter } from "expo-router"; // Added useFocusEffect
import React, { useCallback, useState } from "react"; // Added useCallback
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
const COLUMN_WIDTH = (SCREEN_WIDTH - 60) / 2;

export default function NotesScreen() {
  const router = useRouter();
  const [notes, setNotes] = useState<any[]>([]);
  const [deleteMode, setDeleteMode] = useState(false);
  const STORAGE_KEY = "user_notes";

  // --- UPDATED LOADING LOGIC ---
  useFocusEffect(
    useCallback(() => {
      const loadNotes = async () => {
        try {
          const data = await AsyncStorage.getItem(STORAGE_KEY);
          if (data) {
            setNotes(JSON.parse(data));
          }
        } catch (e) {
          console.error("Failed to load notes", e);
        }
      };

      loadNotes();
    }, [])
  );
  // ------------------------------

  const createNewNote = async () => {
    const newId = Date.now().toString();
    const newNote = { id: newId, title: "", content: "" };
    const updatedNotes = [newNote, ...notes];
    
    // Update local state first for responsiveness
    setNotes(updatedNotes);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedNotes));
    router.push(`/note/${newId}`);
  };

  const deleteNote = async (id: string) => {
    const filtered = notes.filter((n) => n.id !== id);
    setNotes(filtered);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  };

  // ... rest of your render code (return statement and styles) remains exactly the same
  return (
    <View style={styles.container}>
      {/* ... (Keep all your existing ImageBackground and children here) ... */}
       <ImageBackground
        source={require("../../assets/images/Background.png")}
        style={styles.bg}
        resizeMode="cover"
      >
        <View style={styles.overlay} />

        <View style={styles.header}>
          <View>
            <Text style={styles.headerTitle}>Talâan</Text>
            <Text style={styles.headerSubtitle}>{notes.length} na mga tula</Text>
          </View>

          <View style={styles.headerActionGroup}>
            <Pressable 
              style={[styles.circleButton, deleteMode && styles.activeDelete]} 
              onPress={() => setDeleteMode(!deleteMode)}
            >
              <Ionicons name={deleteMode ? "checkmark" : "trash-outline"} size={22} color="#fff" />
            </Pressable>
            
            <Pressable style={styles.circleButton} onPress={() => router.back()}>
               <Ionicons name="close" size={22} color="#fff" />
            </Pressable>
          </View>
        </View>

        <View style={styles.whitePanel}>
          <FlatList
            data={notes}
            numColumns={2}
            keyExtractor={(item) => item.id}
            columnWrapperStyle={styles.row}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 100, paddingTop: 10 }}
            ListEmptyComponent={
              <View style={styles.emptyContainer}>
                <Ionicons name="document-text-outline" size={80} color="#E2E8F0" />
                <Text style={styles.emptyText}>Wala pang nakasulat na tula.</Text>
              </View>
            }
            renderItem={({ item }) => (
              <Pressable
                style={[styles.noteCard, deleteMode && styles.shakingCard]}
                onPress={() => deleteMode ? deleteNote(item.id) : router.push(`/note/${item.id}`)}
              >
                {deleteMode && (
                  <View style={styles.deleteBadge}>
                    <Ionicons name="remove-circle" size={24} color="#FF4D4D" />
                  </View>
                )}
                
                <Text style={styles.noteTitle} numberOfLines={1}>
                  {item.title || "Walang Pamagat"}
                </Text>

                <View style={styles.htmlPreview}>
                  <RenderHtml
                    contentWidth={COLUMN_WIDTH - 32}
                    source={{ html: item.content || "<p>Simulan ang pagsulat...</p>" }}
                    tagsStyles={{
                      p: { fontFamily: "Poppins", fontSize: 13, color: "#64748B", margin: 0 },
                    }}
                  />
                </View>

                <Text style={styles.noteDate}>
                   {new Date(parseInt(item.id)).toLocaleDateString()}
                </Text>
              </Pressable>
            )}
          />
        </View>

        {!deleteMode && (
          <Pressable style={styles.fab} onPress={createNewNote}>
            <Ionicons name="add" size={32} color="#fff" />
          </Pressable>
        )}
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000" },
  bg: { flex: 1 },
  overlay: { ...StyleSheet.absoluteFillObject, backgroundColor: "rgba(15, 23, 42, 0.7)" },

  /* HEADER */
  header: {
    paddingTop: 60,
    paddingBottom: 40,
    paddingHorizontal: 24,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  headerTitle: {
    fontFamily: "Poppins",
    fontSize: 34,
    fontWeight: "800",
    color: "#fff",
  },
  headerSubtitle: {
    color: "rgba(255,255,255,0.7)",
    fontSize: 14,
    fontWeight: "500",
  },
  headerActionGroup: {
    flexDirection: "row",
    gap: 10,
  },
  circleButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(255,255,255,0.15)",
    justifyContent: "center",
    alignItems: "center",
  },
  activeDelete: {
    backgroundColor: "#FF4D4D",
  },

  /* PANEL */
  whitePanel: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    paddingHorizontal: 20,
  },
  row: {
    justifyContent: "space-between",
  },

  /* NOTE CARD */
  noteCard: {
    backgroundColor: "#fff",
    width: COLUMN_WIDTH,
    borderRadius: 20,
    padding: 16,
    marginTop: 15,
    minHeight: 160,
    // Soft shadow
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  shakingCard: {
    borderWidth: 1.5,
    borderColor: "#FF4D4D",
    backgroundColor: "#FFF5F5",
  },
  deleteBadge: {
    position: "absolute",
    top: -8,
    right: -8,
    zIndex: 10,
    backgroundColor: "#fff",
    borderRadius: 12,
  },
  noteTitle: {
    fontFamily: "Poppins",
    fontSize: 16,
    fontWeight: "700",
    color: "#1E293B",
    marginBottom: 6,
  },
  htmlPreview: {
    flex: 1,
    maxHeight: 80,
    overflow: "hidden",
  },
  noteDate: {
    fontSize: 10,
    color: "#94A3B8",
    marginTop: 10,
    fontWeight: "600",
  },

  /* FAB */
  fab: {
    position: "absolute",
    bottom: 30,
    right: 24,
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#2563EB",
    justifyContent: "center",
    alignItems: "center",
    elevation: 8,
    shadowColor: "#2563EB",
    shadowOpacity: 0.4,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
  },

  /* EMPTY STATE */
  emptyContainer: {
    alignItems: "center",
    marginTop: 100,
  },
  emptyText: {
    fontFamily: "Poppins",
    fontSize: 16,
    color: "#94A3B8",
    marginTop: 10,
  },
});