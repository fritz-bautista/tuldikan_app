import { Ionicons } from "@expo/vector-icons";
import { Audio } from "expo-av";
import { useRouter } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import {
  Alert,
  Dimensions,
  Image,
  ImageBackground, // Idinagdag ito
  Platform,
  Pressable,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { dictionaryImages } from "../../../constants/dictionaryImages";

const SCREEN_WIDTH = Dimensions.get("window").width;

type Question = {
  images: any[];
  answer: string;
};

const ANSWERS = ["hírap", "bálot", "sakít", "silà", "daíg", "punò", "sílang", "walâ", "siyá", "sakóp"];
const ALPHABET = "abcdefghijklmnopqrstuvwxyzáéíóúàèìòùâêîôû".split("");

export default function TwoPicsOneWord() {
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string[]>([]);
  const [usedIndexes, setUsedIndexes] = useState<number[]>([]);
  const [message, setMessage] = useState("");
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [sound, setSound] = useState<Audio.Sound | null>(null);
  const [muted, setMuted] = useState(false);

  // PREPARE QUESTIONS
  const questions = useMemo<Question[]>(() => {
    const grouped: Record<string, any[]> = {};
    Object.entries(dictionaryImages).forEach(([key, image]) => {
      const base = key.replace(/\d+$/, "").toLowerCase();
      if (!grouped[base]) grouped[base] = [];
      grouped[base].push(image);
    });
    return ANSWERS.map((answer) => {
      const imgs = grouped[answer.toLowerCase()];
      if (!imgs || imgs.length === 0) return null;
      return { images: imgs.slice(0, 2), answer };
    }).filter(Boolean) as Question[];
  }, []);

  const current = questions[index];

  // KEYBOARD LETTERS
  const letters = useMemo(() => {
    if (!current) return [];
    const answerLetters = current.answer.split("");
    const extra = ALPHABET.sort(() => 0.5 - Math.random()).slice(0, 14 - answerLetters.length);
    return [...answerLetters, ...extra].sort(() => 0.5 - Math.random());
  }, [current]);

  // AUDIO LOGIC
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
      } catch (e) { console.log(e); }
    };
    loadSound();
    return () => { if (soundObj) soundObj.unloadAsync(); };
  }, []);

  const handleExit = () => {
    if (index < questions.length && !answered) {
      Alert.alert("Lumabas?", "Mawawala ang iyong iskor. Sigurado ka ba?", [
        { text: "Manatili", style: "cancel" },
        { text: "Oo", style: "destructive", onPress: () => router.back() },
      ]);
    } else { router.back(); }
  };

  const toggleMute = async () => {
    if (!sound) return;
    await sound.setIsMutedAsync(!muted);
    setMuted(!muted);
  };

  const pickLetter = (letter: string, i: number) => {
    if (!current || answered || usedIndexes.includes(i)) return;
    if (selected.length >= current.answer.length) return;
    setSelected([...selected, letter]);
    setUsedIndexes([...usedIndexes, i]);
  };

  const removeLetter = (i: number) => {
    if (!current || answered) return;
    const newSelected = [...selected];
    newSelected.splice(i, 1);
    const newUsedIndexes = [...usedIndexes];
    newUsedIndexes.splice(i, 1);
    setSelected(newSelected);
    setUsedIndexes(newUsedIndexes);
  };

  const check = () => {
    if (!current || answered) return;
    const isCorrect = selected.join("") === current.answer;
    setAnswered(true);
    if (isCorrect) {
      setScore(score + 1);
      setMessage("Ang galing! Tama ka! 🎉");
    } else {
      setMessage(`Mali! Ang sagot ay: ${current.answer}`);
      setSelected(current.answer.split(""));
    }
  };

  if (!current) {
    return (
      <View style={styles.finishContainer}>
        <Ionicons name="trophy" size={100} color="#FFBE0B" />
        <Text style={styles.finishTitle}>Tapos na!</Text>
        <Text style={styles.finalScoreText}>Iskor: {score} / {questions.length}</Text>
        <Pressable style={styles.mainButton} onPress={() => router.back()}>
          <Text style={styles.buttonText}>Bumalik sa Menu</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      {/* Ginagawang transparent ang notification bar area */}
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      
      <ImageBackground source={require("../../../assets/images/Background.png")} style={styles.bg}>
        <SafeAreaView style={styles.container}>
          
          {/* HEADER (May padding para sa Android Notch/Status Bar) */}
          <View style={styles.header}>
            <View style={styles.headerLeft}>
              <Pressable style={styles.iconBtn} onPress={handleExit}>
                <Ionicons name="chevron-back" size={28} color="#fff" />
              </Pressable>
              <View style={styles.scoreBadge}>
                <Text style={styles.scoreText}>{score}/{questions.length}</Text>
              </View>
            </View>
            <Pressable style={styles.iconBtn} onPress={toggleMute}>
              <Ionicons name={muted ? "volume-mute" : "volume-high"} size={22} color="#fff" />
            </Pressable>
          </View>

          {/* MAIN GAME PANEL */}
          <View style={styles.whitePanel}>
            <Text style={styles.instruction}>Anong salita ito?</Text>

            <View style={styles.imageGrid}>
              {current.images.map((img, i) => (
                <View key={i} style={styles.imageWrapper}>
                  <Image source={img} style={styles.gameImage} />
                </View>
              ))}
            </View>

            <View style={styles.answerRow}>
              {Array.from({ length: current.answer.length }).map((_, i) => (
                <Pressable key={i} style={styles.answerBox} onPress={() => selected[i] && removeLetter(i)}>
                  <Text style={styles.answerText}>{selected[i] || ""}</Text>
                </Pressable>
              ))}
            </View>

            <Text style={[styles.message, { color: message.includes("Tama") ? "#4CAF50" : "#F44336" }]}>
              {message || " "}
            </Text>

            <View style={styles.keyboard}>
              {letters.map((l, i) => (
                <Pressable
                  key={i}
                  style={[styles.letterBtn, usedIndexes.includes(i) && styles.disabled]}
                  onPress={() => pickLetter(l, i)}
                >
                  <Text style={styles.letterBtnText}>{l}</Text>
                </Pressable>
              ))}
            </View>

            <Pressable 
              style={[styles.mainButton, answered && { backgroundColor: '#4CAF50' }]} 
              onPress={answered ? () => { setSelected([]); setUsedIndexes([]); setMessage(""); setAnswered(false); setIndex(index+1); } : check}
            >
              <Text style={styles.buttonText}>{answered ? "Susunod" : "Suriin"}</Text>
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
    // Nilulutas ang overlap sa Notification bar (Android)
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
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
  },
  scoreText: { color: "#fff", fontWeight: "800" },

  whitePanel: {
    flex: 1,
    backgroundColor: "#fff",
    borderTopLeftRadius: 35,
    borderTopRightRadius: 35,
    padding: 20,
    alignItems: "center",
    // Nilulutas ang overlap sa Navigation bar sa ibaba
    marginBottom: Platform.OS === "android" ? 10 : 0, 
  },
  instruction: { fontSize: 18, fontWeight: "900", color: "#FFBE0B", marginBottom: 15 },
  imageGrid: { flexDirection: "row", gap: 10, marginBottom: 20 },
  imageWrapper: {
    width: SCREEN_WIDTH / 2 - 35,
    height: 130,
    borderRadius: 15,
    backgroundColor: "#F1F5F9",
    padding: 5,
  },
  gameImage: { width: "100%", height: "100%", resizeMode: "contain" },
  answerRow: { flexDirection: "row", justifyContent: "center", marginBottom: 10 },
  answerBox: {
    width: 40,
    height: 45,
    borderBottomWidth: 3,
    borderColor: "#CBD5E1",
    marginHorizontal: 3,
    alignItems: "center",
    justifyContent: "center",
  },
  answerText: { fontSize: 22, fontWeight: "900", color: "#1E293B" },
  message: { fontSize: 14, fontWeight: "700", marginBottom: 10 },
  keyboard: { flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: 6, marginBottom: 20 },
  letterBtn: {
    width: 40,
    height: 45,
    backgroundColor: "#FFBE0B",
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    elevation: 2,
  },
  letterBtnText: { fontSize: 18, fontWeight: "800", color: "#fff" },
  disabled: { opacity: 0.2 },
  mainButton: {
    backgroundColor: "#FFBE0B",
    width: "100%",
    paddingVertical: 15,
    borderRadius: 15,
    alignItems: "center",
    marginTop: "auto", // Tinutulak nito ang button sa pinaka-ibaba ng panel
  },
  buttonText: { color: "#fff", fontSize: 18, fontWeight: "800" },
  finishContainer: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  finishTitle: { fontSize: 24, fontWeight: "900", marginTop: 20 },
  finalScoreText: { fontSize: 18, marginVertical: 20 },
});