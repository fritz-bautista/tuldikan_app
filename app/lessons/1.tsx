import NetInfo from "@react-native-community/netinfo";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { WebView } from "react-native-webview";

export default function LessonOne() {
  const [isConnected, setIsConnected] = useState(true);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      setIsConnected(Boolean(state.isConnected));
    });
    return () => unsubscribe();
  }, []);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>

      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.unit}>UNANG PAKSA</Text>
        <Text style={styles.title}>ANG TULA AT ANG MGA SANGKAP NITO</Text>
      </View>

      {/* VIDEO CARD */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>🎥 Video-Aralin</Text>

        {isConnected ? (
          <View style={styles.videoWrapper}>
            <WebView
              source={{ uri: "https://www.youtube.com/embed/5pTCKfFN138" }}
              allowsFullscreenVideo
            />
          </View>
        ) : (
          <View style={styles.offlineBox}>
            <Text style={styles.offlineText}>⚠ Walang Internet Connection</Text>
            <Text style={styles.offlineSub}>
              Kumonek muna sa internet upang mapanood ang video.
            </Text>
          </View>
        )}
      </View>

      {/* CONTENT */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Ano ang Tula?</Text>

        <Text style={styles.paragraph}>
          Ang tula ay pagpapahayag ng mga katotohanan na pinatining at
          pinatingkad ng pananaw at pandama ng makata.
        </Text>

        <Text style={styles.paragraph}>
          Ito ay binubuo ng mga taludtod na nagpapahayag ng adhikain,
          nararamdaman, mithiin, at kapalaran ng manunulat.
        </Text>

        <Text style={styles.quote}>
          • Alejandro Abadilla – “Ang tula ay kamalayang nagpapasigasig.”
        </Text>
        <Text style={styles.quote}>
          • Julian Cruz Balmaceda – “Ang tula ay kaisipang naglalarawan ng kagandahan.”
        </Text>
        <Text style={styles.quote}>
          • Iñigo Ed. Regalado – “Ang tula ay kabuuan ng karikitan.”
        </Text>
      </View>

      {/* DAGDAG KAALAMAN */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Dagdag Kaalaman</Text>

        <Text style={styles.paragraph}>
          May mga tulang hindi sumusunod sa sukat at tugma. Ito ay tinatawag na
          malayang taludturang tula.
        </Text>

        <Text style={styles.subTitle}>Malayang Taludturang Tula</Text>
        <Text style={styles.paragraph}>
          Isa itong uri ng tula na hindi sumusunod sa pamantayan ng
          tradisyunal na pagsulat ngunit pinahahalagahan pa rin ang kariktan.
        </Text>
      </View>

      {/* SANGKAP */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Mga Sangkap ng Tula</Text>

        <Text style={styles.subTitle}>Sukat</Text>
        <Text style={styles.paragraph}>
          Bilang ng pantig sa bawat taludtod ng tula.
        </Text>

        <Text style={styles.subTitle}>Tugma</Text>
        <Text style={styles.paragraph}>
          Pagkakatulad ng tunog ng hulíng pantig ng mga taludtod.
        </Text>

        <Text style={styles.subTitle}>Makabuluhang Diwa</Text>
        <Text style={styles.paragraph}>
          Kaisipan at damdaming nais iparating ng tula.
        </Text>

        <Text style={styles.subTitle}>Indayog o Aliw-iw</Text>
        <Text style={styles.paragraph}>
          Tono at himig ng pagbasa ng tula.
        </Text>

        <Text style={styles.subTitle}>Kariktan</Text>
        <Text style={styles.paragraph}>
          Kagandahan ng mga salitang ginamit sa tula.
        </Text>

        <Text style={styles.subTitle}>Talinghaga</Text>
        <Text style={styles.paragraph}>
          Paggamit ng tayutay at idyoma.
        </Text>

        <Text style={styles.subTitle}>Larawang-Diwa</Text>
        <Text style={styles.paragraph}>
          Pagbibigay-buhay sa imahinasyon ng mambabasa.
        </Text>
      </View>

      {/* BACK */}
      <Pressable style={styles.backButton} onPress={() => router.back()}>
        <Text style={styles.backText}>Bumalik</Text>
      </Pressable>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F6F8FC",
    padding: 10,
  }, 

  header: {
    marginBottom: 20,
    marginTop: 50,
    paddingHorizontal: 20,
  },

  unit: {
    fontSize: 13,
    fontWeight: "600",
    color: "#3a86ff",
  },

  title: {
    fontSize: 24,
    fontWeight: "800",
    color: "#000",
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 18,
    marginBottom: 16,
    elevation: 4,
    gap: 5,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 10,
  },

  subTitle: {
    fontSize: 15,
    fontWeight: "600",
    marginTop: 12,
  },

  paragraph: {
    fontSize: 16,
    lineHeight: 21,
    color: "#333",
    marginTop: 6,
  },

  quote: {
    fontSize: 15,
    fontStyle: "italic",
    color: "#555",
    marginTop: 6,
  },

  videoWrapper: {
    height: 200,
    borderRadius: 14,
    overflow: "hidden",
  },

  offlineBox: {
    padding: 20,
    alignItems: "center",
  },

  offlineText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#ff595e",
  },

  offlineSub: {
    fontSize: 13,
    color: "#555",
    marginTop: 6,
    textAlign: "center",
  },

  backButton: {
    marginTop: 24,
    padding: 16,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: "#c4c4c4",
    alignItems: "center",
    backgroundColor: "#fff",
    marginBottom: 40,
  },

  backText: {
    fontSize: 17,
    fontWeight: "600",
  },
});
