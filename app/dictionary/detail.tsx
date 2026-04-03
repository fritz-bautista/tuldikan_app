import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
    Image,
    ImageBackground,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";
import { dictionaryImages } from "../../constants/dictionaryImages";

export default function DictionaryDetail() {
  const router = useRouter();
  const { word, tuldik, meaning, example } = useLocalSearchParams<{
    word: string;
    tuldik: string;
    meaning: string;
    example: string;
  }>();

  const image = dictionaryImages[tuldik];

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
          <Pressable style={styles.backIconButton} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </Pressable>
          <View style={styles.titleContainer}>
            <Text style={styles.headerTitle}>{tuldik}</Text>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>Homograpo</Text>
            </View>
          </View>
        </View>

        {/* CONTENT PANEL */}
        <View style={styles.whitePanel}>
          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
            
            {/* IMAGE SECTION */}
            <View style={styles.imageContainer}>
              {image ? (
                <Image source={image} style={styles.image} />
              ) : (
                <View style={styles.noImagePlaceholder}>
                  <Ionicons name="image-outline" size={48} color="#CBD5E1" />
                  <Text style={styles.noImageText}>Walang nakitang larawan</Text>
                </View>
              )}
            </View>

            {/* DETAILS SECTION */}
            <View style={styles.detailsContainer}>
              <View style={styles.infoRow}>
                <View style={styles.iconCircle}>
                  <Ionicons name="book-outline" size={20} color="#3A86FF" />
                </View>
                <View style={styles.textGroup}>
                  <Text style={styles.sectionLabel}>Kahulugan</Text>
                  <Text style={styles.meaningText}>{meaning}</Text>
                </View>
              </View>

              <View style={[styles.infoRow, { marginTop: 24 }]}>
                <View style={[styles.iconCircle, { backgroundColor: "#F0FDF4" }]}>
                  <Ionicons name="chatbubble-ellipses-outline" size={20} color="#16A34A" />
                </View>
                <View style={styles.textGroup}>
                  <Text style={styles.sectionLabel}>Halimbawa</Text>
                  <View style={styles.exampleBubble}>
                    <Text style={styles.exampleText}>"{example}"</Text>
                  </View>
                </View>
              </View>
            </View>

            {/* CTA BUTTON */}
            <Pressable 
                style={({ pressed }) => [styles.doneButton, pressed && { opacity: 0.8 }]} 
                onPress={() => router.back()}
            >
              <Text style={styles.doneButtonText}>Naintindihan ko na</Text>
            </Pressable>

          </ScrollView>
        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000" },
  bg: { flex: 1 },
  overlay: { ...StyleSheet.absoluteFillObject, backgroundColor: "rgba(58, 134, 255, 0.85)" },

  /* HEADER */
  header: {
    paddingTop: 60,
    paddingBottom: 50,
    paddingHorizontal: 24,
    flexDirection: "row",
    alignItems: "center",
  },
  backIconButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(255,255,255,0.2)",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  titleContainer: {
    flex: 1,
  },
  headerTitle: {
    fontFamily: "Poppins",
    fontSize: 28,
    fontWeight: "800",
    color: "#fff",
  },
  badge: {
    backgroundColor: "rgba(255,255,255,0.25)",
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 2,
    borderRadius: 8,
    marginTop: 2,
  },
  badgeText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "700",
    textTransform: "uppercase",
  },

  /* PANEL */
  whitePanel: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    marginTop: -20,
    paddingHorizontal: 24,
    paddingTop: 32,
  },

  /* IMAGE */
  imageContainer: {
    width: "100%",
    height: 240,
    backgroundColor: "#F8FAFC",
    borderRadius: 30,
    overflow: "hidden",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 32,
    borderWidth: 1,
    borderColor: "#F1F5F9",
  },
  image: {
    width: "90%",
    height: "90%",
    resizeMode: "contain",
  },
  noImagePlaceholder: {
    alignItems: "center",
    gap: 8,
  },
  noImageText: {
    color: "#94A3B8",
    fontSize: 14,
    fontWeight: "500",
  },

  /* DETAILS */
  detailsContainer: {
    marginBottom: 40,
  },
  infoRow: {
    flexDirection: "row",
    gap: 16,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: "#EFF6FF",
    justifyContent: "center",
    alignItems: "center",
  },
  textGroup: {
    flex: 1,
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: "700",
    color: "#94A3B8",
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 6,
  },
  meaningText: {
    fontSize: 17,
    fontWeight: "500",
    color: "#1E293B",
    lineHeight: 26,
  },
  exampleBubble: {
    backgroundColor: "#F8FAFC",
    padding: 16,
    borderRadius: 20,
    borderTopLeftRadius: 4,
    marginTop: 4,
  },
  exampleText: {
    fontSize: 15,
    fontStyle: "italic",
    color: "#475569",
    lineHeight: 22,
  },

  /* BUTTON */
  doneButton: {
    backgroundColor: "#1E293B",
    paddingVertical: 18,
    borderRadius: 24,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 4,
  },
  doneButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
});