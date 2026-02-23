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
    <ImageBackground
      source={require("../../assets/images/Background.png")}
      style={styles.bg}
      resizeMode="cover"
    >
      {/* HEADER */}
      <View style={styles.header}>
        <View style={styles.headerTextContainer}>
          <Text style={styles.headerTitle}>Diksiyonaryo</Text>
          <Text style={styles.headerSubtitle}>
            Hanapin at alamin ang kahulugan ng mga salita
          </Text>
        </View>
      </View>

      {/* CONTENT */}
      <View style={styles.whitePanel}>
        {/* SEARCH */}
        <TextInput
          placeholder="Hanapin ang Salita"
          placeholderTextColor="#777"
          style={styles.searchInput}
          value={search}
          onChangeText={setSearch}
        />

        {/* LETTER LIST */}
        <FlatList
          data={categories}
          keyExtractor={(item) => item.letter}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 30 }}
          renderItem={({ item }) => {
            const expanded = expandedCategory === item.letter;

            return (
              <View>
                {/* LETTER CARD */}
                <Pressable
                  style={styles.lessonCard}
                  onPress={() =>
                    setExpandedCategory(expanded ? null : item.letter)
                  }
                >
                  <Text style={styles.lessonTitle}>{item.letter}</Text>
                  <Text style={styles.lessonDesc}>
                    {item.words.length} salita
                  </Text>
                </Pressable>

                {/* WORDS */}
                {expanded &&
                  item.words.map((word, index) => (
                    <Pressable
                      key={index}
                      style={styles.wordCard}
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
                    </Pressable>
                  ))}
              </View>
            );
          }}
        />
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
    paddingTop: 70,
    paddingBottom: 24,
    backgroundColor: "#ff006e",
    alignItems: "center",
  },

  headerTextContainer: {
    alignItems: "center",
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
    textAlign: "center",
    width: 260,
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

  /* LETTER CARD */
  lessonCard: {
    backgroundColor: "#fff",
    borderRadius: 24,
    padding: 20,
    marginBottom: 14,
    borderWidth: 2,
    borderColor: "#c4c4c4",
    elevation: 6,
  },

  lessonTitle: {
    fontFamily: "Poppins",
    fontSize: 20,
    fontWeight: "600",
    color: "#000",
    letterSpacing: -0.8,
    lineHeight: 24,
  },

  lessonDesc: {
    fontFamily: "Poppins",
    fontSize: 14,
    color: "#222",
    letterSpacing: -0.3,
    marginTop: 4,
  },

  /* WORD CARD */
  wordCard: {
    backgroundColor: "#fff",
    borderRadius: 18,
    paddingVertical: 14,
    paddingHorizontal: 20,
    marginBottom: 10,
    marginLeft: 12,
    borderWidth: 1.5,
    borderColor: "#d0d0d0",
  },

  wordTitle: {
    fontFamily: "Poppins",
    fontSize: 16,
    fontWeight: "600",
    letterSpacing: -0.4,
    color: "#000",
  },
});
