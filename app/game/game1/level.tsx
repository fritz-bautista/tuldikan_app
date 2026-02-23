import { useMemo, useState } from "react";
import {
  Image,
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { dictionaryImages } from "../../../constants/dictionaryImages";

type Question = {
  images: any[];
  answer: string;
};

/* TARGET ANSWERS */
const ANSWERS = [
  "hírap",
  "bálot",
  "sakít",
  "silà",
  "daíg",
  "sakóp",
  "punò",
  "sílang",
  "walâ",
  "siyá",
];

const ALPHABET = "abcdefghijklmnopqrstuvwxyzáéíóúàèìòùâêîôû".split("");

export default function TwoPicsOneWord() {
  const questions = useMemo<Question[]>(() => {
    const grouped: Record<string, any[]> = {};

    // Group dictionaryImages by base word ignoring numbers, lowercase
    Object.entries(dictionaryImages).forEach(([key, image]) => {
      const base = key.replace(/\d+$/, "").toLowerCase();
      if (!grouped[base]) grouped[base] = [];
      grouped[base].push(image);
    });

    // Build questions from ANSWERS array
    return ANSWERS.map((answer) => {
      const imgs = grouped[answer.toLowerCase()];
      if (!imgs || imgs.length === 0) return null;
      return { images: imgs.slice(0, 2), answer }; // slice will work even if only 1 image
    }).filter(Boolean) as Question[];

  }, []);

  const [index, setIndex] = useState(0);
  const current = questions[index];

  const [selected, setSelected] = useState<string[]>([]);
  const [usedIndexes, setUsedIndexes] = useState<number[]>([]);
  const [message, setMessage] = useState("");

  const letters = useMemo(() => {
    if (!current) return [];
    const answerLetters = current.answer.split("");
    const extra = ALPHABET.sort(() => 0.5 - Math.random()).slice(
      0,
      17 - answerLetters.length
    );
    return [...answerLetters, ...extra].sort(() => 0.5 - Math.random());
  }, [current]);

  const pickLetter = (letter: string, i: number) => {
    if (!current) return;
    if (usedIndexes.includes(i)) return;
    if (selected.length >= current.answer.length) return;
    setSelected((prev) => [...prev, letter]);
    setUsedIndexes((prev) => [...prev, i]);
  };

  const removeLetter = (i: number) => {
    if (!current) return;
    const removed = selected[i];
    const btnIndex = letters.findIndex(
      (l, idx) => l === removed && usedIndexes.includes(idx)
    );
    setSelected((prev) => prev.filter((_, idx) => idx !== i));
    setUsedIndexes((prev) => prev.filter((x) => x !== btnIndex));
  };

  const check = () => {
    if (!current) return;
    setMessage(selected.join("") === current.answer ? "✅ Tama!" : "❌ Subukan muli");
  };

  const next = () => {
    setSelected([]);
    setUsedIndexes([]);
    setMessage("");
    setIndex((prev) => prev + 1);
  };

  // handle finished game
  if (!current) {
    return (
      <View style={styles.finish}>
        <Text style={styles.finishText}>🎉 Tapos na ang laro!</Text>
      </View>
    );
  }

  return (
    <ImageBackground
      source={require("../../../assets/images/Background.png")}
      style={styles.bg}
    >
      <View style={styles.header}>
        <Text style={styles.headerTitle}>2 Pics 1 Word</Text>
        <Text style={styles.headerSubtitle}>
          Hulaan ang salitang tinutukoy
        </Text>
      </View>

      <View style={styles.whitePanel}>
        {/* IMAGES */}
        <View style={styles.imageRow}>
          <Image source={current.images[0]} style={styles.image} />
          <Image source={current.images[1]} style={styles.image} />
        </View>

        {/* ANSWER BOXES */}
        <View style={styles.answerRow}>
          {Array.from({ length: current.answer.length }).map((_, i) => (
            <Pressable
              key={i}
              style={styles.answerBox}
              onPress={() => selected[i] && removeLetter(i)}
            >
              <Text style={styles.answerText}>{selected[i] || ""}</Text>
            </Pressable>
          ))}
        </View>

        {/* LETTER BUTTONS */}
        <View style={styles.letters}>
          {letters.map((l, i) => (
            <Pressable
              key={i}
              style={[styles.letterBtn, usedIndexes.includes(i) && styles.disabled]}
              onPress={() => pickLetter(l, i)}
            >
              <Text style={styles.letterText}>{l}</Text>
            </Pressable>
          ))}
        </View>

        {/* ACTION */}
        {message !== "✅ Tama!" ? (
          <Pressable style={styles.button} onPress={check}>
            <Text style={styles.buttonText}>Suriin</Text>
          </Pressable>
        ) : (
          <Pressable style={styles.button} onPress={next}>
            <Text style={styles.buttonText}>Sunod</Text>
          </Pressable>
        )}

        {message !== "" && (
          <Text
            style={[
              styles.message,
              { color: message.includes("Tama") ? "green" : "red" },
            ]}
          >
            {message}
          </Text>
        )}
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1 },

  header: {
    paddingTop: 70,
    paddingBottom: 24,
    backgroundColor: "#ffbe0b",
    alignItems: "center",
  },

  headerTitle: {
    fontFamily: "Poppins",
    fontSize: 28,
    fontWeight: "700",
    color: "#fff",
  },

  headerSubtitle: {
    fontFamily: "Poppins",
    fontSize: 14,
    color: "rgba(255,255,255,0.9)",
  },

  whitePanel: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 24,
  },

  imageRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 24,
  },

  image: {
    width: "48%",
    height: 160,
    borderRadius: 16,
    resizeMode: "contain",
  },

  answerRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 20,
  },

  answerBox: {
    width: 44,
    height: 44,
    borderWidth: 2,
    borderColor: "#c4c4c4",
    borderRadius: 8,
    marginHorizontal: 4,
    alignItems: "center",
    justifyContent: "center",
  },

  answerText: {
    fontSize: 20,
    fontFamily: "Poppins",
    fontWeight: "600",
  },

  letters: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    marginBottom: 20,
  },

  letterBtn: {
    width: 44,
    height: 44,
    margin: 4,
    borderRadius: 8,
    backgroundColor: "#ffbe0b",
    alignItems: "center",
    justifyContent: "center",
  },

  disabled: {
    opacity: 0.3,
  },

  letterText: {
    fontSize: 18,
    fontFamily: "Poppins",
    fontWeight: "600",
    color: "#fff",
  },

  button: {
    backgroundColor: "#ffbe0b",
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: "center",
    marginBottom: 10,
  },

  buttonText: {
    fontFamily: "Poppins",
    fontSize: 18,
    fontWeight: "600",
    color: "#fff",
  },

  message: {
    textAlign: "center",
    fontSize: 16,
    fontFamily: "Poppins",
  },

  finish: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  finishText: {
    fontSize: 22,
    fontWeight: "700",
  },
});