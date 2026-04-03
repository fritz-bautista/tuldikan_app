import { Ionicons } from "@expo/vector-icons";
import { Audio } from "expo-av";
import { useRouter } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import {
  Alert,
  ImageBackground,
  Platform,
  Pressable,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View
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
    options: [
      "Nobyembre - Disyembre",
      "Nokia - Iphone",
      "Ngayon - Bukas",
      "11 n.u - 12 n.t.",
      "Jagger - Baggy",
      "Gwords - Gaylingo",
    ],
    correct: ["Nobyembre - Disyembre", "Ngayon - Bukas", "11 n.u - 12 n.t."],
  },
  {
    center: "sabóg",
    options: [
      "Buhok na gulo",
      "Bomba",
      "Laruang nakakalat",
      "Damitan na magulo",
      "Malakas na tunog",
      "Delikado",
    ],
    correct: ["Buhok na gulo", "Laruang nakakalat", "Damitan na magulo"],
  },
  {
    center: "mulâ",
    options: [
      "Sinusundan ng kay",
      "Uri ng asno",
      "Sinusundan ng sa",
      "Tumutukoy kung kanino at saan nanggaling",
      "Nagbubuhat ito",
      "Naghihila ito",
    ],
    correct: ["Sinusundan ng kay", "Sinusundan ng sa", "Tumutukoy kung kanino at saan nanggaling"],
  },
  {
    center: "káya",
    options: [
      "Pagsayaw",
      "Pagtatanong",
      "Pagguhit",
      "Pagkanta",
      "Pagdadahilan",
      "Ginagamit sa pagpapaliwanag",
    ],
    correct: ["Pagsayaw", "Pagguhit", "Pagkanta"],
  },
];

const shuffleArray = (arr: string[]) => [...arr].sort(() => Math.random() - 0.5);

export default function MatchingGame() {
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);

  const [muted, setMuted] = useState(false);
  const [sound, setSound] = useState<Audio.Sound | null>(null);

  const current = QUESTIONS[index];
  const totalQuestions = QUESTIONS.length;

  const randomizedOptions = useMemo(
    () => shuffleArray(current?.options || []),
    [current]
  );

  /* BG MUSIC */
  useEffect(() => {
    let soundObj: Audio.Sound | null = null;
    const loadSound = async () => {
      try {
        const { sound } = await Audio.Sound.createAsync(
          require("../../../assets/music/background.mp3"),
          { isLooping: true, volume: 0.5 }
        );
        soundObj = sound;
        setSound(sound);
        await sound.playAsync();
      } catch (e) { console.log("Sound error:", e); }
    };
    loadSound();
    return () => { if (soundObj) soundObj.unloadAsync(); };
  }, []);

  /* HANDLERS */
  const handleExit = () => {
    if (index < totalQuestions && !answered) {
      Alert.alert("Lumabas?", "Sigurado ka bang gusto mong itigil ang laro?", [
        { text: "Manatili", style: "cancel" },
        { text: "Oo", style: "destructive", onPress: () => router.back() },
      ]);
    } else {
      router.back();
    }
  };

  const toggleOption = (option: string) => {
    if (answered) return;
    setSelected((prev) =>
      prev.includes(option)
        ? prev.filter((o) => o !== option)
        : prev.length < 3
        ? [...prev, option]
        : prev
    );
  };

  const checkAnswer = () => {
    setAnswered(true);
    const selectedSet = new Set(selected);
    if (selected.length === 3 && current.correct.every((c) => selectedSet.has(c))) {
      setMessage("Ang galing! Tama ka! ✅");
      setScore((prev) => prev + 1);
    } else {
      setMessage("Paumanhin, mali ang iyong sagot. ❌");
    }
  };

  const nextQuestion = () => {
    setSelected([]);
    setMessage("");
    setAnswered(false);
    setIndex((prev) => prev + 1);
  };

  const toggleMute = async () => {
    if (!sound) return;
    await sound.setIsMutedAsync(!muted);
    setMuted(!muted);
  };

  if (!current) {
    return (
      <View style={styles.finishContainer}>
        <Ionicons name="star" size={100} color="#FFBE0B" />
        <Text style={styles.finishTitle}>Tapos na ang Laro!</Text>
        <Text style={styles.finalScoreText}>Iskor: {score} / {totalQuestions}</Text>
        <Pressable style={styles.mainButton} onPress={() => router.back()}>
          <Text style={styles.buttonText}>Bumalik sa Menu</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      
      <ImageBackground
        source={require("../../../assets/images/Background.png")}
        style={styles.bg}
      >
        <SafeAreaView style={styles.container}>
          
          {/* HEADER SECTION */}
          <View style={styles.header}>
            <View style={styles.headerLeft}>
              <Pressable style={styles.iconBtn} onPress={handleExit}>
                <Ionicons name="chevron-back" size={28} color="#fff" />
              </Pressable>
              <View style={styles.scoreBadge}>
                <Text style={styles.scoreText}>{score}/{totalQuestions}</Text>
              </View>
            </View>
            <Pressable style={styles.iconBtn} onPress={toggleMute}>
              <Ionicons name={muted ? "volume-mute" : "volume-high"} size={22} color="#fff" />
            </Pressable>
          </View>

          {/* MAIN GAME PANEL */}
          <View style={styles.whitePanel}>
            <Text style={styles.headerTitle}>Pagkilala sa Salita</Text>
            <Text style={styles.headerSubtitle}>
              Piliin ang 3 tamang kahulugan o kaugnay na salita
            </Text>

            <View style={styles.centerBox}>
              <Text style={styles.centerText}>{current.center}</Text>
            </View>

            <View style={styles.optionsGrid}>
              {randomizedOptions.map((option) => {
                let bg = "#F8FAFC";
                let border = "#E2E8F0";
                let textColor = "#475569";

                if (answered) {
                  if (current.correct.includes(option)) {
                    bg = "#DCFCE7";
                    border = "#22C55E";
                    textColor = "#166534";
                  } else if (selected.includes(option)) {
                    bg = "#FEE2E2";
                    border = "#EF4444";
                    textColor = "#991B1B";
                  }
                } else if (selected.includes(option)) {
                  bg = "#FEF3C7";
                  border = "#F59E0B";
                  textColor = "#92400E";
                }

                return (
                  <Pressable
                    key={option}
                    style={[
                      styles.optionButton,
                      { backgroundColor: bg, borderColor: border },
                    ]}
                    onPress={() => toggleOption(option)}
                  >
                    <Text style={[styles.optionText, { color: textColor }]}>{option}</Text>
                  </Pressable>
                );
              })}
            </View>

            <View style={{ height: 30, justifyContent: 'center' }}>
                {message !== "" && (
                <Text style={[styles.message, { color: message.includes("Tama") ? "#22C55E" : "#EF4444" }]}>
                    {message}
                </Text>
                )}
            </View>

            {/* ACTION BUTTON */}
            <Pressable
              style={[
                styles.mainButton, 
                !answered && selected.length !== 3 && { opacity: 0.6 },
                answered && { backgroundColor: "#22C55E" }
              ]}
              disabled={!answered && selected.length !== 3}
              onPress={answered ? nextQuestion : checkAnswer}
            >
              <Text style={styles.buttonText}>{answered ? "Susunod na Tanong" : "I-suri"}</Text>
              <Ionicons 
                name={answered ? "arrow-forward" : "checkmark-circle-outline"} 
                size={20} 
                color="#fff" 
                style={{ marginLeft: 8 }} 
              />
            </Pressable>
          </View>
        </SafeAreaView>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1 },
  container: {
    flex: 1,
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  headerLeft: { flexDirection: "row", alignItems: "center", gap: 10 },
  iconBtn: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "center",
    alignItems: "center",
  },
  scoreBadge: {
    backgroundColor: "rgba(0,0,0,0.5)",
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 10,
  },
  scoreText: { color: "#fff", fontWeight: "800", fontSize: 14 },

  whitePanel: {
    flex: 1,
    backgroundColor: "#fff",
    borderTopLeftRadius: 35,
    borderTopRightRadius: 35,
    padding: 24,
    alignItems: "center",
    marginBottom: Platform.OS === "android" ? 10 : 0,
  },

  headerTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: "#1E293B",
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 13,
    color: "#64748B",
    textAlign: "center",
    marginBottom: 20,
  },

  centerBox: {
    width: '100%',
    alignItems: "center",
    marginBottom: 20,
    paddingVertical: 18,
    backgroundColor: "#FEF9C3",
    borderRadius: 20,
    borderWidth: 2,
    borderColor: "#FEF08A",
  },
  centerText: {
    fontSize: 26,
    fontWeight: "900",
    color: "#854D0E",
    letterSpacing: 1,
  },

  optionsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    width: '100%',
  },
  optionButton: {
    width: "48%",
    minHeight: 80,
    padding: 12,
    marginBottom: 12,
    borderRadius: 18,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  optionText: {
    textAlign: "center",
    fontSize: 13,
    fontWeight: "600",
    lineHeight: 18,
  },

  message: {
    textAlign: "center",
    fontSize: 15,
    fontWeight: "700",
  },

  mainButton: {
    backgroundColor: "#FFBE0B",
    flexDirection: 'row',
    width: "100%",
    paddingVertical: 18,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: 'center',
    marginTop: "auto",
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: "800",
    color: "#fff",
  },

  finishContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 40,
  },
  finishTitle: {
    fontSize: 28,
    fontWeight: "900",
    color: "#1E293B",
    marginTop: 20,
  },
  finalScoreText: {
    fontSize: 18,
    color: "#64748B",
    marginVertical: 20,
    fontWeight: "600",
  },
});