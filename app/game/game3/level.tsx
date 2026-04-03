import { Ionicons } from "@expo/vector-icons";
import { Audio } from "expo-av";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  Alert,
  Dimensions,
  Image,
  ImageBackground,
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

/* ===============================
   ONLY WORDS WITHOUT NUMBERS
   =============================== */
const GAME3_KEYS = Object.keys(dictionaryImages).filter(
  (key) => !/\d/.test(key)
);

/* ===============================
   SHUFFLE HELPER
   =============================== */
function shuffleArray<T>(array: T[]) {
  return [...array].sort(() => Math.random() - 0.5);
}

export default function ChooseImageGame() {
  const router = useRouter();

  const [answer, setAnswer] = useState("");
  const [options, setOptions] = useState<{ image: any; word: string }[]>([]);
  const [message, setMessage] = useState("");
  const [score, setScore] = useState(0);
  const [buttonsDisabled, setButtonsDisabled] = useState(false);
  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const [questionCount, setQuestionCount] = useState(0);
  const [gameFinished, setGameFinished] = useState(false);

  const [muted, setMuted] = useState(false);
  const [sound, setSound] = useState<Audio.Sound | null>(null);

  const MAX_QUESTIONS = 15;

  /* ===============================
      GENERATE NEXT QUESTION
      =============================== */
  function generateNextQuestion() {
    if (questionCount >= MAX_QUESTIONS) {
      setGameFinished(true);
      return;
    }

    const correctWord =
      GAME3_KEYS[Math.floor(Math.random() * GAME3_KEYS.length)];

    const baseWord = correctWord.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const similarWords = GAME3_KEYS.filter((w) => {
      const wBase = w.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      return wBase === baseWord && w !== correctWord;
    });

    const wrongWord =
      similarWords.length > 0
        ? similarWords[0]
        : GAME3_KEYS.find((w) => w !== correctWord)!;

    setAnswer(correctWord);
    setOptions(
      shuffleArray([
        { image: dictionaryImages[correctWord], word: correctWord },
        { image: dictionaryImages[wrongWord], word: wrongWord },
      ])
    );

    setMessage("");
    setButtonsDisabled(false);
    setSelectedWord(null);
    setQuestionCount((prev) => prev + 1);
  }

  /* ===============================
      INITIAL LOAD & SOUND
      =============================== */
  useEffect(() => {
    generateNextQuestion();
    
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

  const toggleMute = async () => {
    if (!sound) return;
    await sound.setIsMutedAsync(!muted);
    setMuted(!muted);
  };

  const handleExit = () => {
    if (!gameFinished) {
      Alert.alert("Lumabas?", "Ititigil mo ba ang paglalaro?", [
        { text: "Manatili", style: "cancel" },
        { text: "Oo", style: "destructive", onPress: () => router.back() },
      ]);
    } else { router.back(); }
  };

  /* ===============================
      HANDLE SELECTION
      =============================== */
  function handleSelect(word: string) {
    setButtonsDisabled(true);
    setSelectedWord(word);

    if (word === answer) {
      setMessage("Ang galing! Tama ka! ✅");
      setScore((prev) => prev + 1);
    } else {
      setMessage(`Mali! Ang sagot ay ang kabilang larawan. ❌`);
    }
  }

  /* ===============================
      DONE SCREEN
      =============================== */
  if (gameFinished) {
    return (
      <ImageBackground source={require("../../../assets/images/Background.png")} style={styles.bg}>
        <View style={styles.finishContainer}>
          <Ionicons name="medal" size={100} color="#FFD700" />
          <Text style={styles.finishTitle}>Tapos na!</Text>
          <View style={styles.scoreCircle}>
             <Text style={styles.finalScore}>{score}</Text>
             <Text style={styles.scoreLabel}>/{MAX_QUESTIONS}</Text>
          </View>
          <Text style={styles.finishSub}>
            {score >= MAX_QUESTIONS / 2 ? "Mahusay ang iyong ipinakita! 👏" : "Kaya mo pa 'yan! Subukan muli! 💪"}
          </Text>
          <Pressable style={styles.mainButton} onPress={() => { setScore(0); setQuestionCount(0); setGameFinished(false); generateNextQuestion(); }}>
            <Text style={styles.buttonText}>Ulitin ang Laro</Text>
          </Pressable>
          <Pressable style={[styles.mainButton, { backgroundColor: "#334155", marginTop: 12 }]} onPress={() => router.replace("/home")}>
            <Text style={styles.buttonText}>Balik sa Home</Text>
          </Pressable>
        </View>
      </ImageBackground>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      <ImageBackground source={require("../../../assets/images/Background.png")} style={styles.bg}>
        <SafeAreaView style={styles.container}>
          
          {/* HEADER */}
          <View style={styles.header}>
            <View style={styles.headerLeft}>
              <Pressable style={styles.iconBtn} onPress={handleExit}>
                <Ionicons name="chevron-back" size={28} color="#fff" />
              </Pressable>
              <View style={styles.scoreBadge}>
                <Text style={styles.scoreText}>{score} • {questionCount}/{MAX_QUESTIONS}</Text>
              </View>
            </View>
            <Pressable style={styles.iconBtn} onPress={toggleMute}>
              <Ionicons name={muted ? "volume-mute" : "volume-high"} size={22} color="#fff" />
            </Pressable>
          </View>

          {/* MAIN GAME PANEL */}
          <View style={styles.whitePanel}>
            <Text style={styles.instruction}>Hanapin ang larawan ng:</Text>
            <Text style={styles.wordToGuess}>{answer}</Text>

            <View style={styles.imageGrid}>
              {options.map((opt, i) => {
                let borderCol = "#E2E8F0";
                let bgCol = "#F8FAFC";

                if (selectedWord) {
                  if (opt.word === answer) { borderCol = "#22C55E"; bgCol = "#DCFCE7"; }
                  else if (opt.word === selectedWord) { borderCol = "#EF4444"; bgCol = "#FEE2E2"; }
                }

                return (
                  <Pressable
                    key={i}
                    style={[styles.imageCard, { borderColor: borderCol, backgroundColor: bgCol }]}
                    onPress={() => handleSelect(opt.word)}
                    disabled={buttonsDisabled}
                  >
                    <Image source={opt.image} style={styles.image} />
                    {selectedWord && opt.word === answer && (
                        <View style={styles.checkOverlay}>
                            <Ionicons name="checkmark-circle" size={40} color="#22C55E" />
                        </View>
                    )}
                  </Pressable>
                );
              })}
            </View>

            <View style={{ height: 40, justifyContent: 'center' }}>
                {message !== "" && <Text style={[styles.message, { color: message.includes("Tama") ? "#166534" : "#991B1B" }]}>{message}</Text>}
            </View>

            {message !== "" && (
              <Pressable style={styles.mainButton} onPress={generateNextQuestion}>
                <Text style={styles.buttonText}>Susunod</Text>
                <Ionicons name="arrow-forward" size={20} color="#fff" style={{ marginLeft: 8 }} />
              </Pressable>
            )}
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
  instruction: { fontSize: 16, color: "#64748B", fontWeight: "600" },
  wordToGuess: {
    fontSize: 40,
    fontWeight: "900",
    color: "#1E293B",
    marginVertical: 10,
    textAlign: "center",
  },
  imageGrid: {
    flex: 1,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20,
  },
  imageCard: {
    width: "85%",
    height: "40%",
    borderWidth: 4,
    borderRadius: 24,
    padding: 10,
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: { width: "90%", height: "90%", resizeMode: "contain" },
  checkOverlay: {
      position: 'absolute',
      top: 10,
      right: 10,
  },
  message: { textAlign: "center", fontSize: 16, fontWeight: "700" },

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
  },
  buttonText: { fontSize: 18, fontWeight: "800", color: "#fff" },

  finishContainer: { flex: 1, justifyContent: "center", alignItems: "center", padding: 24 },
  finishTitle: { fontSize: 36, fontWeight: "900", color: "#fff", marginTop: 10 },
  scoreCircle: {
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 8,
    borderColor: "#FFBE0B",
    backgroundColor: 'rgba(255,255,255,0.1)',
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 20,
  },
  finalScore: { fontSize: 50, fontWeight: "900", color: "#fff" },
  scoreLabel: { fontSize: 18, color: "#FFBE0B", fontWeight: "700" },
  finishSub: { fontSize: 18, color: "#fff", textAlign: "center", marginBottom: 30, fontWeight: "600" },
});