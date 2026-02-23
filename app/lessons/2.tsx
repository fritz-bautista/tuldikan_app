import { useRouter } from "expo-router";
import {
    Image,
    Linking,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";

import { dictionaryImages } from "../../constants/dictionaryImages";
import { capitalize } from "../../utils/formatWord";

/* ---------- helper for dynamic images ---------- */
function TuldikImage({
  word,
  tuldik,
}: {
  word: string;
  tuldik: string;
}) {
  const folder = capitalize(word);
  const key = `${folder}_${tuldik}`;
  const source = dictionaryImages[key];

  if (!source) {
    return <Text style={styles.noImage}>Walang larawan</Text>;
  }

  return (
    <Image source={source} style={styles.image} resizeMode="contain" />
  );
}

export default function IkalawangPaksa() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        <Text style={styles.title}>IKALAWANG PAKSA</Text>
        <Text style={styles.subtitle}>
          PARAAN SA PAGSULAT NG TULA AT ANG PAGTUTULDIK SA MGA SALITANG HOMOGRAPO
        </Text>

        {/* ---------- existing content ---------- */}
        <Text style={styles.section}>BAGO SUMULAT NG TULA</Text>
        <Text style={styles.text}>
          Mag-isip ng isang napapanahong paksa o usapin na batid ng nakararami.
        </Text>

        {/* ---------- TULDIK SECTION (INCORPORATED) ---------- */}
        <Text style={styles.section}>Ano ang Tuldik?</Text>

        <Text
          style={styles.link}
          onPress={() =>
            Linking.openURL("https://www.youtube.com/watch?v=tC3R8avIVaM")
          }
        >
          ▶ Panoorin ang Video tungkol sa Tuldik
        </Text>

        <Text style={styles.text}>
          Ang Tuldik o tinatawag ding asento ay alinman sa mga simbolo sa itaas ng
          titik upang gumabay sa diin at kahulugan ng isang salita.
        </Text>

        <Text style={styles.text}>
          Sa Manwal sa Masinop na Pagsulat ng Komisyon sa Wikang Filipino,
          ipinanumbalik ang paggamit ng tuldik upang maiwasan ang kalituhan sa mga
          salitang homograpo.
        </Text>

        {/* ---------- TULDIK PAHILIS ---------- */}
        <Text style={styles.section}>Tuldik Pahilís (´)</Text>

        <Text style={styles.word}>hápon</Text>
        <TuldikImage word="hapon" tuldik="hápon" />
        <Text style={styles.meaning}>
          Oras mula sa tanghalì hanggang sa paglubog ng araw.
        </Text>

        <Text style={styles.word}>búhay</Text>
        <TuldikImage word="buhay" tuldik="búhay" />
        <Text style={styles.meaning}>
          Buong kasaysayan ng isang tao.
        </Text>

        {/* ---------- MABILIS ---------- */}
        <Text style={styles.section}>Tuldik Pahilís (Mabilis)</Text>

        <Text style={styles.word}>Hapón</Text>
        <TuldikImage word="hapon" tuldik="hapón" />
        <Text style={styles.meaning}>
          Katawagan sa taong naninirahan sa Japan.
        </Text>

        <Text style={styles.word}>buháy</Text>
        <TuldikImage word="buhay" tuldik="buháy" />
        <Text style={styles.meaning}>
          Kasalukuyang umaandar o gumagana.
        </Text>

        {/* ---------- PAIWÀ ---------- */}
        <Text style={styles.section}>Tuldik Paiwà (`)</Text>

        <Text style={styles.word}>punò</Text>
        <TuldikImage word="puno" tuldik="punò" />
        <Text style={styles.meaning}>
          Taong may nakatataas na posisyon o pinuno.
        </Text>

        {/* ---------- PAKUPYÂ ---------- */}
        <Text style={styles.section}>Tuldik Pakupyâ (ˆ)</Text>

        <Text style={styles.word}>punô</Text>
        <TuldikImage word="puno" tuldik="punô" />
        <Text style={styles.meaning}>
          Sagad na ang laman ng sisidlan.
        </Text>

        <Text style={styles.section}>Tandaan</Text>
        <Text style={styles.text}>
          Mahalaga ang wastong pagtutuldik upang maiwasan ang kalituhan sa pagbása
          at pagpapakahulugan ng mga homograpo sa pagsulat ng tula.
        </Text>

        {/* ---------- END ---------- */}
      </ScrollView>

      <Pressable style={styles.backButton} onPress={() => router.back()}>
        <Text style={styles.backText}>Bumalik</Text>
      </Pressable>
    </View>
  );
}

/* ---------------- STYLES ---------------- */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 24,
    paddingTop: 40,
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 15,
    color: "#555",
    marginBottom: 24,
  },
  section: {
    fontSize: 18,
    fontWeight: "700",
    marginTop: 22,
    marginBottom: 10,
  },
  text: {
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 10,
    color: "#333",
  },
  link: {
    fontSize: 14,
    color: "#2563eb",
    marginBottom: 12,
    fontWeight: "500",
  },
  word: {
    fontSize: 17,
    fontWeight: "600",
    marginTop: 10,
  },
  meaning: {
    fontSize: 14,
    marginBottom: 16,
  },
  image: {
    width: "100%",
    height: 180,
    marginVertical: 8,
  },
  noImage: {
    fontSize: 12,
    color: "#999",
  },
  backButton: {
    paddingVertical: 14,
    borderRadius: 30,
    borderWidth: 2,
    alignItems: "center",
    marginBottom: 20,
  },
  backText: {
    fontSize: 16,
    fontWeight: "600",
  },
});
