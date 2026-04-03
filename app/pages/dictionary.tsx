import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import {
  FlatList,
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import dictionaryData from "../../assets/data/filipino_dictionary.json";

interface Word {
  word: string;
  tuldik: string;
  meaning: string;
  example: string;
}

interface Category {
  letter: string;
  words: Word[];
}

export default function DictionaryScreen() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);

  const categories: Category[] = useMemo(() => {
    const map: Record<string, Word[]> = {};

    dictionaryData
      .filter((w) =>
        w.word.toLowerCase().includes(search.toLowerCase())
      )
      .forEach((word) => {
        const letter = word.word[0].toUpperCase();
        if (!map[letter]) map[letter] = [];
        map[letter].push(word);
      });

    return Object.keys(map)
      .sort()
      .map((letter) => ({ letter, words: map[letter] }));
  }, [search]);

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
            <Ionicons name="chevron-back" size={24} color="#fff" />
          </Pressable>
          <Text style={styles.headerTitle}>Diksiyonaryo</Text>
          <Text style={styles.headerSubtitle}>
            Hanapin at alamin ang kahulugan ng mga salita
          </Text>
        </View>

        {/* WHITE PANEL */}
        <View style={styles.whitePanel}>
          {/* SEARCH BOX */}
          <View style={styles.searchContainer}>
            <Ionicons name="search" size={20} color="#9CA3AF" />
            <TextInput
              placeholder="Hanapin ang Salita..."
              placeholderTextColor="#9CA3AF"
              style={styles.searchInput}
              value={search}
              onChangeText={setSearch}
            />
            {search.length > 0 && (
              <Pressable onPress={() => setSearch("")}>
                <Ionicons name="close-circle" size={18} color="#9CA3AF" />
              </Pressable>
            )}
          </View>

          {/* LETTER LIST */}
          <FlatList
            data={categories}
            keyExtractor={(item) => item.letter}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 40 }}
            renderItem={({ item }) => {
              const expanded = expandedCategory === item.letter || search.length > 0;

              return (
                <View style={styles.categoryWrapper}>
                  {/* LETTER HEADER */}
                  <Pressable
                    style={[
                      styles.letterCard,
                      expanded && styles.letterCardExpanded
                    ]}
                    onPress={() =>
                      setExpandedCategory(expandedCategory === item.letter ? null : item.letter)
                    }
                  >
                    <View style={styles.letterCircle}>
                      <Text style={styles.letterText}>{item.letter}</Text>
                    </View>
                    <Text style={styles.letterInfo}>{item.words.length} na salita</Text>
                    <Ionicons 
                      name={expanded ? "chevron-up" : "chevron-down"} 
                      size={20} 
                      color="#9CA3AF" 
                    />
                  </Pressable>

                  {/* WORDS UNDER THIS LETTER */}
                  {expanded && (
                    <View style={styles.wordListContainer}>
                      {item.words.map((word, index) => (
                        <Pressable
                          key={index}
                          style={({ pressed }) => [
                            styles.wordRow,
                            pressed && { backgroundColor: "#FDF2F8" }
                          ]}
                          onPress={() =>
                            router.push({
                              pathname: "/dictionary/detail",
                              params: {
                                word: word.word,
                                tuldik: word.tuldik,
                                meaning: word.meaning,
                                example: word.example,
                              },
                            })
                          }
                        >
                          <Text style={styles.wordTitle}>{word.tuldik}</Text>
                          <Ionicons name="arrow-forward-circle-outline" size={20} color="#FF006E" />
                        </Pressable>
                      ))}
                    </View>
                  )}
                </View>
              );
            }}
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
    backgroundColor: "rgba(255, 0, 110, 0.85)" // Solid Magenta/Pink vibe
  },

  /* HEADER */
  header: {
    paddingTop: 60,
    paddingBottom: 40,
    paddingHorizontal: 24,
    alignItems: "center",
  },
  iconButton: {
    position: 'absolute',
    left: 24,
    top: 60,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.2)",
    justifyContent: "center",
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 30,
    fontWeight: "800",
    color: "#fff",
    letterSpacing: -1,
  },
  headerSubtitle: {
    marginTop: 6,
    fontSize: 14,
    color: "rgba(255,255,255,0.9)",
    textAlign: "center",
    width: "80%",
    lineHeight: 20,
  },

  /* PANEL */
  whitePanel: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    marginTop: -20,
    paddingHorizontal: 20,
    paddingTop: 30,
  },

  /* SEARCH BOX */
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF",
    borderRadius: 20,
    paddingHorizontal: 16,
    marginBottom: 24,
    height: 56,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
    color: "#1E293B",
    fontWeight: "500",
  },

  /* LETTER CARD */
  categoryWrapper: {
    marginBottom: 12,
  },
  letterCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF",
    borderRadius: 20,
    padding: 12,
    paddingRight: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  letterCardExpanded: {
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    backgroundColor: "#F9FAFB",
  },
  letterCircle: {
    width: 44,
    height: 44,
    borderRadius: 15,
    backgroundColor: "#FF006E",
    justifyContent: "center",
    alignItems: "center",
  },
  letterText: {
    color: "#FFF",
    fontSize: 22,
    fontWeight: "800",
  },
  letterInfo: {
    flex: 1,
    marginLeft: 15,
    fontSize: 15,
    fontWeight: "600",
    color: "#475569",
  },

  /* WORD LIST */
  wordListContainer: {
    backgroundColor: "#FFF",
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    paddingBottom: 10,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: "#F1F5F9",
    borderTopWidth: 0,
  },
  wordRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 14,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F5F9",
  },
  wordTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1E293B",
  },
});