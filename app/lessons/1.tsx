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
// Import expo-av for local video playback
import { ResizeMode, Video } from 'expo-av';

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
        <Text style={styles.paragraph}>
          Panoorin ang araling ito na tumatalakay sa elemento ng tula.
        </Text>

        <View style={styles.videoWrapper}>
          <Video
            style={styles.video}
            // Ensure the path matches your folder structure exactly
            source={require("../../assets/video/tula.mp4")}
            useNativeControls
            resizeMode={ResizeMode.CONTAIN}
            isLooping={false}
            shouldPlay={false}
          />
        </View>
        
        {!isConnected && (
          <Text style={styles.localVideoNote}>
            ℹ️ Naka-offline ka, ngunit maaari mo pa ring panoorin ang video na ito.
          </Text>
        )}
      </View>

      {/* ANO ANG TULA */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Ano ang Tula?</Text>

        <Text style={styles.paragraph}>
          Ang tula ay pagpapahayag ng mga katotohanan na pinatining at pinatingkad ng pananaw at pandama ng makata.
        </Text>

        <Text style={styles.paragraph}>
          Ang tula ay binubuo ng mga taludtod na hindi naglalaman ng salita na walang puwang kundi ito ay tungkol sa adhikain, nararamdaman at mithiin at kapalaran ng mga manunulat.
        </Text>

        <View style={styles.quoteBox}>
          <Text style={styles.quote}>
            • <Text style={styles.bold}>Alejandro Abadilla</Text> – “Ang tula ay kamalayang nagpapasigasig.”
          </Text>
          <Text style={styles.quote}>
            • <Text style={styles.bold}>Julian Cruz Balmaceda</Text> – “Ang tula ay kaisipang naglalarawan ng kagandahan, karikitan at kadakilaan.”
          </Text>
          <Text style={styles.quote}>
            • <Text style={styles.bold}>Iñigo Ed. Regalado</Text> – “Ang tula ay isang kagandahan, dula, katas, larawan at kabuuang tanang karikitan na nakikita alinmang silong ng langit.”
          </Text>
        </View>
      </View>

      {/* DAGDAG KAALAMAN */}
      <View style={styles.card}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>Dagdag Kaalaman!</Text>
        </View>

        <Text style={styles.paragraph}>
          May mga tula tayong nababasa o nalilikha na hindi natin isinasaalang-alang ang sukat at tugma. Ito ay ang tinatawag na di-tradisyunal o malayang taludturang tula.
        </Text>

        <Text style={styles.subTitle}>Malayang Taludturang Tula</Text>
        <Text style={styles.paragraph}>
          Ang malayang taludturang tula ay ang tulang hindi sumusunod sa pamantayan ng tradisyunal na pagsulat ng tula. Ito ay maaaring hindi sumusunod sa bilang ng pantig kada taludtod ng isang saknong o yaong walang sukat na sinusundan. Maaaring wala rin itong tugmaan sa dulo ng pantig ng huling salita kada taludtod. Mayroon din namang walang sukat ngunit isinasaalang-alang ang tugmaan.
        </Text>
      </View>

      {/* MGA SANGKAP */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Ano-ano ang mga Sangkap ng Tula?</Text>

        <Text style={styles.subTitle}>Sukat</Text>
        <Text style={styles.paragraph}>
          Ito ang bilang ng pantig sa bawat taludtod ng isang tula. Sa tradisyunal na paraan ng pagsulat ng tula, ang karaniwang ginagamit na sukat ay <Text style={styles.bold}>Wawaluhin, Lalabindalawahin, at Lalabing-animin</Text>.
        </Text>

        <Text style={styles.subTitle}>Tugma</Text>
        <Text style={styles.paragraph}>
          Ang tugma ay pumapatungkol sa pagkakatulad ng tunog ng huling salita sa bawat taludtod.
        </Text>

        <View style={styles.nestedContent}>
          <Text style={styles.bold}>1. Tugmang Ganap</Text>
          <Text style={styles.paragraph}>
            Ang huling pantig ng dulong salita ay magkakasintunog at maaaring magkakatulad ang bigkas.
          </Text>
          <Text style={[styles.bold, { marginTop: 10 }]}>2. Tugmang Karaniwan</Text>
          <Text style={styles.paragraph}>
            Magkakatulad ang tunog sa huling pantig ngunit magkaiba ang diin.
          </Text>
        </View>

        <Text style={styles.subTitle}>Kariktan</Text>
        <Text style={styles.paragraph}>
          Paraan ng paggamit ng mga piling-piling salita na gumigising sa mayamang guni-guni.
        </Text>

        <Text style={styles.subTitle}>Talinghaga</Text>
        <Text style={styles.paragraph}>
          Ang paggamit ng <Text style={styles.bold}>idyoma at tayutay</Text> upang ang tula ay maging mas masining.
        </Text>
      </View>

      {/* BACK BUTTON */}
      <Pressable style={styles.backButton} onPress={() => router.back()}>
        <Text style={styles.backText}>Bumalik sa Listahan</Text>
      </Pressable>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F0F2F5",
    padding: 16,
  },
  header: {
    marginBottom: 20,
    marginTop: 60,
    paddingHorizontal: 10,
  },
  unit: {
    fontSize: 13,
    fontWeight: "700",
    color: "#007AFF",
    letterSpacing: 1.2,
  },
  title: {
    fontSize: 26,
    fontWeight: "900",
    color: "#1A1A1A",
    lineHeight: 32,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#1A1A1A",
    marginBottom: 10,
  },
  subTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#333",
    marginTop: 18,
    borderLeftWidth: 4,
    borderLeftColor: "#007AFF",
    paddingLeft: 10,
  },
  paragraph: {
    fontSize: 13,
    lineHeight: 20,
    color: "#444",
    marginTop: 8,
    textAlign: "justify",
  },
  bold: {
    fontWeight: "700",
    color: "#000",
  },
  quoteBox: {
    marginTop: 15,
    backgroundColor: "#F9F9F9",
    padding: 15,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: "#DDD",
  },
  quote: {
    fontSize: 15,
    fontStyle: "italic",
    color: "#555",
    marginBottom: 10,
  },
  badge: {
    alignSelf: "flex-start",
    backgroundColor: "#E3F2FD",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    marginBottom: 10,
  },
  badgeText: {
    color: "#007AFF",
    fontWeight: "700",
    fontSize: 12,
  },
  videoWrapper: {
    height: 220,
    borderRadius: 15,
    overflow: "hidden",
    marginTop: 15,
    backgroundColor: "#000",
  },
  video: {
    flex: 1,
    alignSelf: 'stretch',
  },
  localVideoNote: {
    fontSize: 12,
    color: "#666",
    fontStyle: "italic",
    marginTop: 10,
    textAlign: "center",
  },
  nestedContent: {
    marginLeft: 10,
    marginTop: 10,
    paddingLeft: 10,
    borderLeftWidth: 1,
    borderLeftColor: "#EEE",
  },
  backButton: {
    marginTop: 10,
    padding: 18,
    borderRadius: 15,
    backgroundColor: "#1A1A1A",
    alignItems: "center",
    marginBottom: 50,
  },
  backText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#FFF",
  },
});