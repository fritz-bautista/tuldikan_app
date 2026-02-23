import { useRouter } from "expo-router";
import { ImageBackground, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

export default function AboutScreen() {
  const router = useRouter();

  return (
    <ImageBackground
      source={require("../../assets/images/Background.png")}
      style={styles.bg}
      resizeMode="cover"
    >
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Impormasyon</Text>
        <Text style={styles.headerSubtitle}>
          Alamin ang tungkol sa app na ito
        </Text>
      </View>

      {/* CONTENT */}
      <View style={styles.whitePanel}>
        <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
          {/* ABOUT CARD */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Tungkol sa Aplikasyon</Text>
            <Text style={styles.cardText}>
              Ang aplikasyong ito ay nilikha upang maging gabay sa pagsulat ng tula at paggamit ng palatuldikan sa mga salitang homograpo o mga salitang iisa ang baybay subalit magkaiba ng bigkas at kahulugan. Makatutulong ito upang mas mapayabong pa ang pagkatuto at pagsasanay sa pagsulat ng tula sa pamamagitan ng interaktibong pagkatuto. Magiging kasiya-siyá ang pag-aaral hinggil sa pagsulat ng tula at paraan ng pagpili ng mga salita gamit ang palatuldikan sa mga homograpo dahil ang aplikasyon ito ay nagtataglay ng mga kaakit-akit na mga disenyo, mga paksang nilalaman, at mga larong magigiliwan ng bawat isang nagpapayabong ng kasanyan sa pagsulat ng tula.
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Mga Tampok</Text>
            <Text style={styles.cardText}>
              Tampok sa aplikasyon ito ang Mga Paksa, Diksyunaryo, Mga Laro at Talaan{'\n\n'}

              • <Text style={{ fontWeight: "600" }}>Mga Paksa:</Text> Nakapaloob ang mga araling hinggil sa Tula, Paraan ng Pagsulat ng Tula, Palatuldikan at Homograpo. Ito ang makatutulong sa pagpapaunlad ng kasanayan sa pagsulat ng tula at pagpili ng mga salitang homograpo gamit ang palatuldikan.{'\n\n'}

              • <Text style={{ fontWeight: "600" }}>Diksyunaryo:</Text> Nakapaloob dito ang mga salitang homograpo o mga salitang iisa ang baybay ngunit may higit sa isa ang kahulugan ng bigkas. Bawat salita ay may tamang pagtutuldik, halimbawa at larawan upang mas madaling matutuhan ang paggamit sa tuldik.{'\n\n'}

              • <Text style={{ fontWeight: "600" }}>Mga Laro:</Text> Interaktibong laro na susubok sa tamang paggamit ng tuldik sa mga salita. Binubuo ng tatlong laro na may iba't ibang antas ngunit kasiyá-siyá laruin at susubok sa inyong kakayahan.{'\n\n'}

              • <Text style={{ fontWeight: "600" }}>Talaan:</Text> Magagamit sa pagsasanay sa pagsulat ng tula gamit ang mga salitang homograpo. Ito ang magsisilbing imbakan ng inyong mga tula upang mapahusay ang kasanayan sa pagsulat at paggamit ng wastong tuldik.
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Developer o Tagapagbuto</Text>
            <Text style={styles.cardText}>
              Ang app na ito ay ginawa ni FRITZ HAROLD BAUTISTA bilang bahagi ng isang educational project. Layunin nitong maghatid ng kaalaman sa wikang Filipino sa pamamagitan ng interactive na paraan.{'\n\n'}
              Sanggunián
            </Text>
          </View>

          {/* BACK BUTTON */}
          <Pressable
            style={styles.backButton}
            onPress={() => router.push("/home")}
          >
            <Text style={styles.backText}>Bumalik</Text>
          </Pressable>
        </ScrollView>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1 },

  /* HEADER */
  header: {
    paddingTop: 80,
    paddingBottom: 40,
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.25)",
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
  },

  /* WHITE PANEL */
  whitePanel: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingTop: 28,
    paddingHorizontal: 24,
  },

  /* CARDS */
  card: {
    backgroundColor: "#fff",
    borderRadius: 24,
    padding: 20,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: "#c4c4c4",
    elevation: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardTitle: {
    fontFamily: "Poppins",
    fontSize: 20,
    fontWeight: "600",
    color: "#000",
    marginBottom: 8,
    letterSpacing: -0.5,
  },
  cardText: {
    fontFamily: "Poppins",
    fontSize: 15,
    color: "#222",
    lineHeight: 22,
    letterSpacing: -0.3,
  },

  /* BACK BUTTON */
  backButton: {
    backgroundColor: "#fff",
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: "center",
    marginTop: 24,
    marginBottom: 32,
    borderColor: "#c4c4c4",
    borderWidth: 2,
  },
  backText: {
    fontFamily: "Poppins",
    fontSize: 18,
    fontWeight: "600",
    color: "#000",
    letterSpacing: -0.5,
  },
});