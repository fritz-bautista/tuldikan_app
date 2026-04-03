import { Ionicons } from "@expo/vector-icons"; // Assuming you use Expo Icons
import { useRouter } from "expo-router";
import { Dimensions, ImageBackground, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

const { width } = Dimensions.get("window");

export default function AboutScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <ImageBackground
        source={require("../../assets/images/Background.png")}
        style={styles.bg}
        resizeMode="cover"
      >
        {/* OVERLAY FOR BETTER READABILITY */}
        <View style={styles.overlay} />

        {/* HEADER */}
        <View style={styles.header}>
          <Pressable style={styles.iconButton} onPress={() => router.back()}>
            <Ionicons name="chevron-back" size={24} color="#fff" />
          </Pressable>
          <Text style={styles.headerTitle}>Impormasyon</Text>
          <Text style={styles.headerSubtitle}>Alamin ang tungkol sa aplikasyon</Text>
        </View>

        {/* CONTENT PANEL */}
        <View style={styles.contentPanel}>
          <ScrollView 
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 60 }}
          >
            {/* ABOUT SECTION */}
            <View style={styles.sectionHeader}>
              <Ionicons name="information-circle" size={20} color="#2563eb" />
              <Text style={styles.sectionTitle}>Tungkol sa Aplikasyon</Text>
            </View>
            <Text style={styles.descriptionText}>
              Ang aplikasyong ito ay nilikha upang maging gabay sa pagsulat ng tula at paggamit ng palatuldikan sa mga salitang homograpo. 
              Makatutulong ito upang mas mapayabong pa ang pagkatuto sa pamamagitan ng interaktibong disenyo at mga larong magigiliwan ng lahat.
            </Text>

            {/* FEATURES SECTION */}
            <View style={styles.sectionHeader}>
              <Ionicons name="star" size={20} color="#2563eb" />
              <Text style={styles.sectionTitle}>Mga Tampok</Text>
            </View>

            <View style={styles.featureGrid}>
              <FeatureItem icon="book" title="Mga Paksa" desc="Aralin hinggil sa Tula at Homograpo." />
              <FeatureItem icon="library" title="Diksyunaryo" desc="Wastong tuldik, halimbawa, at larawan." />
              <FeatureItem icon="game-controller" title="Mga Laro" desc="Interaktibong pagsubok sa kakayahan." />
              <FeatureItem icon="pencil" title="Talaan" desc="Imbakan ng iyong mga nilikhang tula." />
            </View>
          </ScrollView>
        </View>
      </ImageBackground>
    </View>
  );
}

// Sub-component for Feature Items
function FeatureItem({ icon, title, desc }: { icon: any; title: string; desc: string }) {
  return (
    <View style={styles.featureItem}>
      <View style={styles.featureIconBox}>
        <Ionicons name={icon} size={22} color="#2563eb" />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.featureTitle}>{title}</Text>
        <Text style={styles.featureDesc}>{desc}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000" },
  bg: { flex: 1 },
  overlay: { ...StyleSheet.absoluteFillObject, backgroundColor: "rgba(0,0,0,0.3)" },

  /* HEADER */
  header: {
    paddingTop: 60,
    paddingBottom: 80,
    paddingHorizontal: 24,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.2)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: "800",
    color: "#fff",
    letterSpacing: -1,
  },
  headerSubtitle: {
    fontSize: 16,
    color: "rgba(255,255,255,0.8)",
    fontWeight: "500",
  },

  /* CONTENT PANEL */
  contentPanel: {
    flex: 1,
    backgroundColor: "#F8F9FA",
    borderTopLeftRadius: 36,
    borderTopRightRadius: 36,
    marginTop: -40, // Overlaps the header
    paddingHorizontal: 24,
    paddingTop: 32,
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    gap: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1A1A1A",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  descriptionText: {
    fontSize: 15,
    lineHeight: 24,
    color: "#4A4A4A",
    marginBottom: 32,
  },

  /* FEATURE GRID */
  featureGrid: {
    marginBottom: 32,
    gap: 16,
  },
  featureItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 20,
    gap: 16,
    // Soft Shadow
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  featureIconBox: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: "#EFF6FF",
    justifyContent: "center",
    alignItems: "center",
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1A1A1A",
    marginBottom: 2,
  },
  featureDesc: {
    fontSize: 13,
    color: "#666",
    lineHeight: 18,
  },

  /* DEVELOPER CARD */
  devCard: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    marginBottom: 24,
  },
  devHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 12,
  },
  avatarPlaceholder: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#111827",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: { color: "#fff", fontWeight: "700" },
  devName: { fontSize: 16, fontWeight: "700", color: "#111" },
  devRole: { fontSize: 12, color: "#666", fontWeight: "500" },
  devText: { fontSize: 14, color: "#4A4A4A", lineHeight: 20 },
  referenceLink: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 12,
    alignSelf: "flex-start",
  },
  referenceText: { fontSize: 13, color: "#666", fontWeight: "600", textDecorationLine: "underline" },

  /* BUTTON */
  primaryButton: {
    backgroundColor: "#111827",
    paddingVertical: 18,
    borderRadius: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  primaryButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
});