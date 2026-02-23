import { useState } from "react";
import {
    ImageBackground,
    Pressable,
    StyleSheet,
    Text,
    View,
} from "react-native";

/* GAME DATA */
type Question = {
  center: string;
  options: string[];
  correct: string[];
};

const QUESTIONS: Question[] = [
  {
    center: "kális",
    options: [
      "Gamit sa misa",
      "Pag-aalis ng buko ng kawayan upang kuminis",
      "Nilalagyan ng sagradong alak",
      "Ginagamit ng pari",
      "Pagtatangal ng balahibo ng baboy upang kuminis",
      "Pagpapakinis ng anong bagay",
    ],
    correct: ["Gamit sa misa", "Nilalagyan ng sagradong alak", "Ginagamit ng pari"],
  },
  {
    center: "lípas",
    options: ["Nobyembre - Disyembre", "Nokia - Iphone", "Ngayon - Bukas", "11 n.u - 12 n.t.", "Jagger - Baggy", "Gwords - Gaylingo"],
    correct: ["Nobyembre - Disyembre", "Ngayon - Bukas", "11 n.u - 12 n.t."],
  },
  {
    center: "sabóg",
    options: ["Buhok na gulo", "Bomba", "Laruang nakakalat", "Damitan na magulo", "Malakas na tunog", "Delikado"],
    correct: ["Buhok na gulo", "Laruang nakakalat", "Damitan na magulo"],
  },
  {
    center: "mulâ",
    options: ["Sinusundan ng kay", "Uri ng asno", "Sinusundan ng sa", "Tumutukoy kung kanino at saan nanggaling", "Nagbubuhat ito", "Naghihila ito"],
    correct: ["Sinusundan ng kay", "Sinusundan ng sa", "Tumutukoy kung kanino at saan nanggaling"],
  },
  {
    center: "káya",
    options: ["Pagsayaw", "Pagtatanong", "Pagguhit", "Pagkanta", "Pagdadahilan", "Ginagamit sa pagpapaliwanag"],
    correct: ["Pagsayaw", "Pagguhit", "Pagkanta"],
  },
];

// HELPER: shuffle array
const shuffleArray = (arr: string[]) => [...arr].sort(() => Math.random() - 0.5);

export default function MatchingGame() {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string[]>([]);
  const [message, setMessage] = useState("");

  const current = QUESTIONS[index];
  if (!current) {
    return (
      <View style={styles.finish}>
        <Text style={styles.finishText}>🎉 Tapos na ang laro!</Text>
      </View>
    );
  }

  // Randomize options
  const randomizedOptions = shuffleArray(current.options);

  const toggleOption = (option: string) => {
    setSelected((prev) =>
      prev.includes(option)
        ? prev.filter((o) => o !== option)
        : prev.length < 3
        ? [...prev, option]
        : prev
    );
    setMessage("");
  };

  const checkAnswer = () => {
    const correctSet = new Set(current.correct);
    const selectedSet = new Set(selected);

    if (
      selected.length === 3 &&
      current.correct.every((c) => selectedSet.has(c))
    ) {
      setMessage("✅ Tama!");
    } else {
      setMessage("❌ Mali. Subukan muli!");
    }
  };

  const nextQuestion = () => {
    setSelected([]);
    setMessage("");
    setIndex((prev) => prev + 1);
  };

  return (
    <ImageBackground
      source={require("../../../assets/images/Background.png")}
      style={styles.bg}
    >
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Pagkilala sa Salita</Text>
        <Text style={styles.headerSubtitle}>
          Piliin ang 3 tamang salita mula sa nakapalibot
        </Text>
      </View>

      <View style={styles.whitePanel}>
        {/* CENTER WORD */}
        <View style={styles.centerBox}>
          <Text style={styles.centerText}>{current.center}</Text>
        </View>

        {/* OPTIONS */}
        <View style={styles.options}>
          {randomizedOptions.map((option) => (
            <Pressable
              key={option}
              style={[
                styles.optionButton,
                selected.includes(option) && styles.optionSelected,
              ]}
              onPress={() => toggleOption(option)}
            >
              <Text style={styles.optionText}>{option}</Text>
            </Pressable>
          ))}
        </View>

        {/* MESSAGE */}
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

        {/* BUTTON */}
        {message === "✅ Tama!" ? (
          <Pressable style={styles.button} onPress={nextQuestion}>
            <Text style={styles.buttonText}>Sunod</Text>
          </Pressable>
        ) : (
          <Pressable
            style={[
              styles.button,
              { opacity: selected.length === 3 ? 1 : 0.6 },
            ]}
            disabled={selected.length !== 3}
            onPress={checkAnswer}
          >
            <Text style={styles.buttonText}>Suriin</Text>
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
    textAlign: "center",
    paddingHorizontal: 16,
  },

  whitePanel: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 24,
  },

  centerBox: {
    alignItems: "center",
    marginBottom: 24,
    padding: 16,
    backgroundColor: "#ffeb99",
    borderRadius: 16,
  },

  centerText: {
    fontSize: 22,
    fontWeight: "700",
  },

  options: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  optionButton: {
    width: "48%",
    padding: 12,
    marginBottom: 12,
    backgroundColor: "#fff",
    borderRadius: 16,
    borderWidth: 2,
    borderColor: "#c4c4c4",
  },

  optionSelected: {
    backgroundColor: "#ffbe0b",
  },

  optionText: {
    textAlign: "center",
    fontSize: 16,
  },

  message: {
    textAlign: "center",
    fontSize: 16,
    marginVertical: 12,
  },

  button: {
    backgroundColor: "#ffbe0b",
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: "center",
    marginTop: 12,
  },

  buttonText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#fff",
  },

  finish: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  finishText: {
    fontSize: 22,
    fontWeight: "700",
  },
});
