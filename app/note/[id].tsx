import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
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

  return (
    <View style={styles.container}>
      <ImageBackground
        source={require("../../assets/images/Background.png")}
        style={styles.bg}
        resizeMode="cover"
      >
        <View style={styles.overlay} />

        {/* HEADER */}
        <View style={styles.header}>
          <Pressable style={styles.iconButton} onPress={() => router.back()}>
            <Ionicons name="close-outline" size={28} color="#fff" />
          </Pressable>

          <Text style={styles.headerTitle}>I-edit ang Tula</Text>

          <Pressable style={styles.saveButton} onPress={saveNote}>
            <Text style={styles.saveButtonText}>I-save</Text>
          </Pressable>
        </View>

        {/* EDITOR PANEL */}
        <KeyboardAvoidingView 
          behavior={Platform.OS === "ios" ? "padding" : "height"} 
          style={styles.whitePanel}
        >
          <ScrollView 
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            {/* TITLE INPUT */}
            <TextInput
              style={styles.titleInput}
              placeholder="Pamagat ng iyong tula..."
              placeholderTextColor="#94A3B8"
              value={title}
              onChangeText={setTitle}
              multiline={false}
            />

            <View style={styles.divider} />

            {/* RICH EDITOR */}
            <RichEditor
              ref={richText}
              initialContentHTML={content}
              placeholder="Dito magsisimula ang iyong obra maestra..."
              onChange={(text) => setContent(text)}
              editorStyle={{
                backgroundColor: "transparent",
                color: "#1E293B",
                placeholderColor: "#CBD5E1",
                contentCSSText: "font-family: Poppins; font-size: 17px; min-height: 400px;",
              }}
              style={styles.richEditor}
            />
          </ScrollView>

          {/* TOOLBAR (Floating at the bottom of the panel) */}
          <RichToolbar
            editor={richText}
            actions={[
              actions.setBold,
              actions.setItalic,
              actions.insertBulletsList,
              actions.insertOrderedList,
              actions.undo,
              actions.redo,
            ]}
            style={styles.toolbar}
            selectedIconTint="#2563EB"
            iconTint="#64748B"
          />
        </KeyboardAvoidingView>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000" },
  bg: { flex: 1 },
  overlay: { ...StyleSheet.absoluteFillObject, backgroundColor: "rgba(15, 23, 42, 0.75)" },

  /* HEADER */
  header: {
    paddingTop: 50,
    paddingBottom: 30,
    paddingHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  headerTitle: {
    fontFamily: "Poppins",
    fontSize: 18,
    fontWeight: "700",
    color: "#fff",
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.15)",
    justifyContent: "center",
    alignItems: "center",
  },
  saveButton: {
    backgroundColor: "#2563EB",
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    shadowColor: "#2563EB",
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 4,
  },
  saveButtonText: {
    color: "#fff",
    fontWeight: "700",
    fontFamily: "Poppins",
  },

  /* WHITE PANEL */
  whitePanel: {
    flex: 1,
    backgroundColor: "#fff",
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    paddingTop: 30,
    paddingHorizontal: 24,
  },

  titleInput: {
    fontFamily: "Poppins",
    fontSize: 24,
    fontWeight: "800",
    color: "#0F172A",
    marginBottom: 10,
    paddingVertical: 5,
  },
  divider: {
    height: 1,
    backgroundColor: "#F1F5F9",
    marginBottom: 20,
  },

  richEditor: {
    flex: 1,
    minHeight: 400,
  },

  /* TOOLBAR */
  toolbar: {
    backgroundColor: "#F8FAFC",
    borderTopWidth: 1,
    borderTopColor: "#E2E8F0",
    borderRadius: 0,
    marginHorizontal: -24, // Para dikit sa edges ng panel
    paddingBottom: Platform.OS === 'ios' ? 20 : 0, // Padding para sa safe area
  },
});