import { useEffect, useState } from "react";
import {
    Image,
    ImageBackground,
    Pressable,
    StyleSheet,
    Text,
    View,
} from "react-native";
import { dictionaryImages } from "../../../constants/dictionaryImages";

// Convert dictionaryImages to array of entries
const DICTIONARY_ENTRIES = Object.entries(dictionaryImages).map(([key, image]) => ({
  tuldik: key,
  image,
}));

export default function InfiniteChooseImageGame() {
  const [currentWord, setCurrentWord] = useState("");
  const [options, setOptions] = useState<{ tuldik: string; image: any }[]>([]);
  const [message, setMessage] = useState("");

  const generateNextQuestion = () => {
    if (DICTIONARY_ENTRIES.length < 2) {
      console.warn("Not enough dictionary entries!");
      return;
    }

    // pick a random correct word
    const correct = DICTIONARY_ENTRIES[Math.floor(Math.random() * DICTIONARY_ENTRIES.length)];

    // pick a random wrong word (make sure it's not the same as correct)
    let wrong;
    do {
      wrong = DICTIONARY_ENTRIES[Math.floor(Math.random() * DICTIONARY_ENTRIES.length)];
    } while (wrong.tuldik === correct.tuldik);

    // randomize order
    const randomizedOptions = Math.random() < 0.5 ? [correct, wrong] : [wrong, correct];

    setCurrentWord(correct.tuldik);
    setOptions(randomizedOptions);
    setMessage("");

    console.log("Question generated:", correct.tuldik, randomizedOptions);
  };

  useEffect(() => {
    generateNextQuestion();
  }, []);

  const handleSelect = (selected: { tuldik: string; image: any }) => {
    if (!selected) return;

    if (selected.tuldik === currentWord) {
      setMessage("✅ Tama!");
    } else {
      setMessage("❌ Mali!");
    }
  };

  return (
    <ImageBackground
      source={require("../../../assets/images/Background.png")}
      style={styles.bg}
    >
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Alamin ang Larawan</Text>
        <Text style={styles.headerSubtitle}>
          Piliin ang larawan na tumutukoy sa salita
        </Text>
      </View>

      <View style={styles.whitePanel}>
        <View style={styles.wordBox}>
          <Text style={styles.wordText}>{currentWord}</Text>
        </View>

        <View style={styles.imageRow}>
          {options.map((opt, i) => (
            <Pressable
              key={i}
              onPress={() => handleSelect(opt)}
              style={styles.imageContainer}
            >
              <Image source={opt.image} style={styles.image} />
            </Pressable>
          ))}
        </View>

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

        {message === "✅ Tama!" && (
          <Pressable style={styles.button} onPress={generateNextQuestion}>
            <Text style={styles.buttonText}>Sunod</Text>
          </Pressable>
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

  headerTitle: { fontSize: 28, fontWeight: "700", color: "#fff" },

  headerSubtitle: {
    fontSize: 14,
    color: "rgba(255,255,255,0.9)",
    textAlign: "center",
    paddingHorizontal: 16,
  },

  whitePanel: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 24,
    justifyContent: "center",
  },

  wordBox: {
    alignItems: "center",
    marginBottom: 24,
    padding: 16,
    backgroundColor: "#ffeb99",
    borderRadius: 16,
  },

  wordText: { fontSize: 22, fontWeight: "700" },

  imageRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 24,
  },

  imageContainer: {
    width: "48%", // explicit container width
    height: 160,  // explicit container height
  },

  image: {
    width: "100%",
    height: "100%",
    borderRadius: 16,
    resizeMode: "contain",
  },

  message: { textAlign: "center", fontSize: 16, marginVertical: 12 },

  button: {
    backgroundColor: "#ffbe0b",
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: "center",
    marginTop: 12,
  },

  buttonText: { fontSize: 18, fontWeight: "600", color: "#fff" },
});
