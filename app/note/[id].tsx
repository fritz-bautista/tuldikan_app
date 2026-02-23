import AsyncStorage from "@react-native-async-storage/async-storage";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
    ImageBackground,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";
import { RichEditor, RichToolbar, actions } from "react-native-pell-rich-editor";

export default function NoteEditor() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const STORAGE_KEY = "user_notes";

  const richText = useRef<RichEditor>(null);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((data) => {
      if (data) {
        const notes = JSON.parse(data);
        const note = notes.find((n: any) => n.id === id);
        if (note) {
          setTitle(note.title);
          setContent(note.content);
        }
      }
    });
  }, [id]);

  const saveNote = async () => {
    const data = await AsyncStorage.getItem(STORAGE_KEY);
    let notes = data ? JSON.parse(data) : [];
    notes = notes.map((n: any) =>
      n.id === id ? { ...n, title: title.trim(), content } : n
    );
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
    router.back();
  };

  const cancelEdit = () => {
    router.back();
  };

  return (
    <ImageBackground
      source={require("../../assets/images/Background.png")}
      style={styles.bg}
      resizeMode="cover"
    >
      {/* HEADER */}
      <View style={styles.header}>
        <Pressable style={styles.cancelButton} onPress={cancelEdit}>
          <Text style={styles.cancelText}>Cancel</Text>
        </Pressable>

        <Text style={styles.headerTitle}>Edit Note</Text>

        <Pressable style={styles.saveTopButton} onPress={saveNote}>
          <Text style={styles.saveTextTop}>Save</Text>
        </Pressable>
      </View>

      {/* CONTENT PANEL */}
      <View style={styles.whitePanel}>
        <ScrollView contentContainerStyle={{ paddingBottom: 30 }}>
          {/* TITLE */}
          <TextInput
            style={styles.titleInput}
            placeholder="Title"
            value={title}
            onChangeText={setTitle}
          />

          {/* RICH EDITOR */}
          <RichEditor
            ref={richText}
            initialContentHTML={content}
            placeholder="Start typing your note..."
            onChange={(text) => setContent(text)}
            editorStyle={{
              backgroundColor: "#f4f4f4",
              color: "#222",
              placeholderColor: "#888",
              contentCSSText: "font-family: Poppins; font-size:16px;",
            }}
            style={styles.richEditor}
          />

          {/* TOOLBAR */}
          <RichToolbar
            editor={richText}
            actions={[actions.setBold, actions.setItalic, actions.insertBulletsList, actions.insertOrderedList]}
            iconMap={{
              [actions.setBold]: () => <Text style={{ fontWeight: "700" }}>B</Text>,
              [actions.setItalic]: () => <Text style={{ fontStyle: "italic" }}>I</Text>,
            }}
            style={styles.toolbar}
          />
        </ScrollView>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1 },

  header: {
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 24,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "rgba(0,0,0,0.15)",
  },

  headerTitle: {
    fontFamily: "Poppins",
    fontSize: 22,
    fontWeight: "700",
    color: "#fff",
  },

  cancelButton: {
    backgroundColor: "#ff4d4d",
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
  },
  cancelText: { color: "#fff", fontWeight: "600", fontFamily: "Poppins" },

  saveTopButton: {
    backgroundColor: "#003275",
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
  },
  saveTextTop: { color: "#fff", fontWeight: "600", fontFamily: "Poppins" },

  whitePanel: {
    flex: 1,
    backgroundColor: "#fff",
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    marginTop: -10,
    paddingTop: 24,
    paddingHorizontal: 24,
  },

  titleInput: {
    fontFamily: "Poppins",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#999999",
    paddingVertical: 8,
  },

  richEditor: {
    fontFamily: "Poppins",
    minHeight: 250,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#c4c4c4",
    marginBottom: 12,
    padding: 12,
  },

  toolbar: {
    backgroundColor: "#fff",
    borderRadius: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#c4c4c4",
  },
});
