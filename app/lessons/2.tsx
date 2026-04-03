import { useRouter } from "expo-router";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
// 1. Import Video and ResizeMode from expo-av
import { ResizeMode, Video } from "expo-av";
import { dictionaryImages } from "../../constants/dictionaryImages";

/* ---------- Helper for Dynamic Images & Labels ---------- */
function TuldikImage({ tuldik, halimbawa }: { tuldik: string; halimbawa?: string }) {
  const source = dictionaryImages[tuldik];

  return (
    <View style={styles.exampleContainer}>
      <View style={styles.imageWrapper}>
        {source ? (
          <Image source={source} style={styles.image} resizeMode="contain" />
        ) : (
          <View style={styles.noImageBox}>
            <Text style={styles.noImageText}>Walang larawan para sa {tuldik}</Text>
          </View>
        )}
      </View>
      {halimbawa && (
        <View style={styles.exampleTextContainer}>
          <Text style={styles.halimbawaLabel}>Halimbawa:</Text>
          <Text style={styles.halimbawaText}>{halimbawa}</Text>
        </View>
      )}
    </View>
  );
}

export default function IkalawangPaksa() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <Text style={styles.unitText}>IKALAWANG PAKSA</Text>
          <Text style={styles.title}>
            PARAAN SA PAGSULAT NG TULA AT ANG PAGTUTULDIK SA MGA SALITANG HOMOGRAPO
          </Text>
        </View>

        {/* BAGO SUMULAT */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>BAGO SUMULAT NG TULA</Text>
          <Text style={styles.paragraph}>
            Mag-isip ng isang napapanahong paksa o usapin na batid ng nakararami. Mas mainam ay ang paksang ito ay gusto mong talakayin dahil may nalalaman ka tungkol dito o maaaring may karanasan ka tungkol sa paksa.
          </Text>
          <View style={styles.guideBox}>
            <Text style={styles.guideTitle}>Gamitin ang mga gabay na tanong ito:</Text>
            <Text style={styles.guideText}>1. Ano ang nais mong bigyang talakay na usapin na may nalalaman ka?</Text>
            <Text style={styles.guideText}>2. Bakit mo nais itong gawan ng isang tula?</Text>
          </View>
        </View>

        {/* PAGSULAT NG TULA */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>PAGSULAT NG TULA</Text>
          <Text style={styles.paragraph}>
            Ngayong may paksa ka na, handa ka nang sumulat ng iyong tula. Tandaan ang mga sangkap NA dapat taglayin ng tula. Maaaring balikan ang video-aralin upang magabayan ka.
          </Text>
          <Text style={[styles.subSectionTitle, { marginTop: 15 }]}>
            Narito ang mga dapat tandaan sa pagsulat ng tula:
          </Text>
          <Text style={styles.paragraph}>
            1. Sa pagsulat ng tula kailangang pumili ka ng pinakamagaganda at pinakaangkop na mga salita na maglalarawan sa iyong paksa. Pumili ka rin ng mga salitang makatutulong upang hindi makapagdulot ng kalituhan sa iyo at sa iyong mambabása.
          </Text>
          <Text style={styles.paragraph}>
            Narito ang isang paraan upang pumili at gamitin ang mga homograpo sa ating gagawing tula. Ito ay makatutulong upang mas maging epektibo tayong manunulat ng isang tula.
          </Text>
          <Text style={styles.emphasisText}>Aralin, Unawain, At Isabuhay natin ang mga ito!</Text>
        </View>

        {/* HOMOGRAPO DEFINITION */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>ANG HOMOGRAPO, TULDIK, AT PALATULDIKAN</Text>
          <Text style={styles.subSectionTitle}>Ano ang Homograpo?</Text>
          <Text style={styles.paragraph}>
            Ang Homograpo ay ang salitang may isang anyo o baybay ngunit mayroong dalawa o higit pang diin at kahulugan.
          </Text>

          {/* HOMOGRAPO TABLE */}
          <View style={styles.table}>
            <View style={styles.tableRowHeader}>
              <Text style={styles.tableHeaderCell}>Salita</Text>
              <Text style={styles.tableHeaderCell}>Pagpapakahulugan</Text>
            </View>
            <View style={styles.tableRow}>
              <Text style={styles.tableCellBold}>HAPON</Text>
              <Text style={styles.tableCell}>
                Oras mula sa tanghalì hanggang sa paglubog ng araw. / Katawagan sa tao na naninirahan sa Japan.
              </Text>
            </View>
            <View style={styles.tableRow}>
              <Text style={styles.tableCellBold}>PUNO</Text>
              <Text style={styles.tableCell}>
                Punongkahoy o ang katawan nitó. - Táong may nakatataas na posisyon. / Sagad na ang laman ng sisidlan.
              </Text>
            </View>
            <View style={styles.tableRow}>
              <Text style={styles.tableCellBold}>PITO</Text>
              <Text style={styles.tableCell}>
                Pamilang (7) sa pagitan ng anim at walo. / Kasangkapang hinihipan upang tumunog.
              </Text>
            </View>
            <View style={styles.tableRow}>
              <Text style={styles.tableCellBold}>LAMANG</Text>
              <Text style={styles.tableCell}> Tangì o wala nang iba pa. / Kahigitán sa anumang bagay o paraan.</Text>
            </View>
            <View style={styles.tableRow}>
              <Text style={styles.tableCellBold}>SAWA</Text>
              <Text style={styles.tableCell}>
                Pagkawala ng gana. / Malaking ahas na walang kamandag. / (Pang-uri) Walang gana o interes.
              </Text>
            </View>
          </View>

          <Text style={[styles.paragraph, { marginTop: 15 }]}>
            Ang mga homograpo ay madalas nakapagbibigay ng kalituhan sa kung paano nating bibigyang kahulugan ang salitang may iisang baybay katulad ng mga halimbawa.
          </Text>
          <Text style={styles.paragraph}>
            Sa pagpili ng mga salitang ating gagamitin sa susulatin nating tula, tiyakin nating hindi ito makapagdudulot ng kalituhan sa atin at sa ating mga mambabása. Matuto tayong suriin at piliin ang mga homograpo. Upang wasto at hindi malito, ang tuldik ang gagamiting sagisag o pananda.
          </Text>
        </View>

        {/* TULDIK VIDEO (UPDATED TO LOCAL ASSET) */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Ano ang Tuldik?</Text>
          <View style={styles.videoWrapper}>
            {/* 2. Replaced WebView with Video component */}
            <Video
              source={require("../../assets/video/tuldik.mp4")}
              style={styles.video}
              useNativeControls
              resizeMode={ResizeMode.CONTAIN}
              isLooping={false}
            />
          </View>
          <Text style={styles.paragraph}>
            Bago basahin ang mga nakatalâ sa ibabâ panoorin ang video na ito.
          </Text>
          <Text style={styles.paragraph}>
            Ang Tuldik o tinatawag ding asento ay alinman sa mga simbolo sa itaas ng titik upang gumabay sa diin at kahulugan ng isang salita.
          </Text>
          <Text style={styles.paragraph}>
            Sa Manwal sa Masinop na Pagsulat ng Komisyon sa Wikang Filipino muling ipinanumbalik ang paggamit ng tuldik upang maiwasan ang kalituhan. Sa ABAKADANG Tagalog, tatlong tuldik ang ipinakilala: malumay, malumi, mabilis, at maragsa.
          </Text>
        </View>

        {/* TULDIK PAHILIS */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Tuldik Pahilís (´)</Text>
          <Text style={styles.paragraph}>Ito ang panandang ginagamit para sa mga salitang may diing malumay.</Text>
          
          <Text style={styles.wordLabel}>hápon</Text>
          <TuldikImage 
            tuldik="hápon" 
            halimbawa="Hápon na nang makauwi si Andoy galing paaralan." 
          />
          <Text style={styles.meaningText}>Oras mula sa tanghalì hanggang sa paglubog ng araw.</Text>

          <Text style={[styles.wordLabel, { marginTop: 20 }]}>búhay</Text>
          <TuldikImage 
            tuldik="búhay" 
            halimbawa="Ang búhay ng pamilya Rizal ay nakatalâ na sa kasaysayan." 
          />
          <Text style={styles.meaningText}>1. Buong kasaysayan ng isang tao.{"\n"}2. Panahong itinatagal ng anuman búhat sa pagsisimula nitó hanggang sa matapos.</Text>

          <View style={styles.divider} />

          <Text style={styles.paragraph}>Ang tuldik pahillis ay ginagamit ding pananda para sa mga salitang may diing mabilis.</Text>
          
          <Text style={styles.wordLabel}>Hapón</Text>
          <TuldikImage 
            tuldik="Hapón" 
            halimbawa="Ang mga Hapón ang nanakop sa ating bayan." 
          />
          <Text style={styles.meaningText}>Katawagan sa tao na naninirahan sa Japan.</Text>

          <Text style={[styles.wordLabel, { marginTop: 20 }]}>buháy</Text>
          <TuldikImage 
            tuldik="buháy" 
            halimbawa="Buháy na buháy ang katawan ni Danaya sa tuwing siya ay nag-eehersisyo." 
          />
          <Text style={styles.meaningText}>Kasalukuyang umaandar (kung sa anumang aparato o makina).</Text>
        </View>

        {/* TULDIK PAIWA */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Tuldik Paiwà (`)</Text>
          <Text style={styles.paragraph}>Ito ang panandang ginagamit para sa mga salitang ang diing malumi.</Text>
          
          <Text style={styles.wordLabel}>pasò</Text>
          <TuldikImage 
            tuldik="pasò" 
            halimbawa="Ang pasò sa kamay ni Mutya ay dulot ng kumukulong mantika." 
          />
          <Text style={styles.meaningText}>Pinsala sa balát na bunga ng pagkakadait sa anumang napakainit.</Text>

          <Text style={[styles.wordLabel, { marginTop: 20 }]}>punò</Text>
          <TuldikImage 
            tuldik="punò" 
            halimbawa="Ang mga punò ay nakatutulong sa pagpapabuti ng ating kalikasan." 
          />
          <Text style={styles.meaningText}>1. Punongkahoy o ang katawan nitó.{"\n"}2. Táong may nakatataas na posisyon o siyang namamahala sa isang gawain.</Text>
        </View>

        {/* TULDIK PAKUPYA */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Tuldik Pakupyâ (ˆ)</Text>
          <Text style={styles.paragraph}>Ito ang panandang ginagamit para sa mga salitang ang diing malumi (Maragsa/Pakupya context).</Text>
          
          <Text style={styles.wordLabel}>pasò (Halimbawa ng Pagkakaiba)</Text>
          <TuldikImage 
            tuldik="pasò" 
            halimbawa="Ang pasò sa kamay ni Mutya ay dulot ng kumukulong mantika." 
          />
          
          <Text style={[styles.wordLabel, { marginTop: 20 }]}>punô</Text>
          <TuldikImage 
            tuldik="punô" 
            halimbawa="Punô na ang timbang pampaligo ni Rosa." 
          />
          <Text style={styles.meaningText}>Sagad na ang laman ng sisidlan (lalo kung hanggang sa bunganga).</Text>
        </View>

        {/* PALATULDIKAN GUIDELINES */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Ano ang Palatuldikan?</Text>
          <Text style={styles.paragraph}>
            Ang Palatuldikan ay ang sistema ng mga tuntunin sa wastong paglalagay ng tuldik sa salita. Mahalaga ito upang maiwasan ang pagkakamali sa pagbása at pagpapakahulugan.
          </Text>

          <Text style={styles.subSectionTitle}>NARITO ANG MGA GABAY SA PAGTUTULDIK</Text>
          
          <Text style={styles.boldText}>Para sa mga salitang Malumay (´):</Text>
          <Text style={styles.paragraph}>• Ang diin ay nása ikalawang pantig mula sa dulo at walang impit. Tinutuldikan sa patinig ng ikalawang pantig mula sa dulo.</Text>
          <TuldikImage tuldik="lámang" halimbawa="Si Manny lámang ang nakakuha ng unang gantimpala." />
          <TuldikImage tuldik="nása" halimbawa="Nása sa kabilang kanto ang bahay ni Crispin." />

          <Text style={[styles.boldText, { marginTop: 15 }]}>Para sa mga salitang Mabilis (´):</Text>
          <Text style={styles.paragraph}>• Binabása nang tuloy-tuloy at ang diin ay nasa hulíng pantig ngunit walang impit. Tinutuldikan sa patinig ng huling pantig.</Text>
          <TuldikImage tuldik="lamáng" halimbawa="Lamáng ng dalawang puntos ang Gilas Pilipinas." />
          <TuldikImage tuldik="sawá" halimbawa="Kinain ng sawá ang alagang manok ni Selso." />

          <Text style={[styles.boldText, { marginTop: 15 }]}>Para sa mga salitang Malumi (`):</Text>
          <Text style={styles.paragraph}>• Binabása nang malumay at ang diin ay may impit na tunog sa hulihan. Tinutuldikan sa patinig ng huling pantig.</Text>
          <TuldikImage tuldik="nasà" halimbawa="Ang pagnanasà ni Angela na manalo ay hindi na mangyayari." />
          <TuldikImage tuldik="sawà" halimbawa="Nagsasawà na si Sabel sa araw-araw nilang ulam." />

          <Text style={[styles.boldText, { marginTop: 15 }]}>Para sa mga salitang Maragsa (ˆ):</Text>
          <Text style={styles.paragraph}>• Binabása nang tuloy-tuloy at ang diin ay nása huling pantig ngunit may impit sa dulo. Tinutuldikan sa patinig ng huling pantig.</Text>
          <TuldikImage tuldik="sawâ" halimbawa="Sawâ na ang mag-asawa sa araw-araw nilang pagsasama." />
          <TuldikImage tuldik="sakâ" halimbawa="Si Bernardo ay bumili ng tsitseriya sakâ ng isang malamig na palamig." />
        </View>

        {/* TANDAAN & STEPS */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>TANDAAN</Text>
          <Text style={styles.paragraph}>
            Maaring gamiting gabay ang bahaging Diksyunaryo ng aplikasyong ito upang táyo ay makapili ng mga homograpo. Ito ay makatutulong upang maiparating nating mabuti ang mensahe sa mambabása.
          </Text>
          <Text style={[styles.subSectionTitle, { marginTop: 15 }]}>Sa pagpapatuloy... Narito pa ang dapat tandaan:</Text>
          <Text style={styles.paragraph}>2. Gamitin mo ang iyong mga pandama: paningin, pansalat, pang-amoy, pandinig, at damdamin sa pagbuo ng iyong tula.</Text>
          <Text style={styles.paragraph}>3. Maging makatotohanan ka sa iyong paglalarawan sa iyong sinusulat na tula.</Text>
          <Text style={styles.paragraph}>4. Huwag mong limitahan ang sarili mo sa pagsulat ng iyong tula. Huwag isiping maikli o wag isiping mahaba, basta ipahayag mo ang iyong nasasaisip.</Text>
          <Text style={styles.paragraph}>5. Maaaring gabayan ang sarili sa pagbabalik sa apat na himagsik ni Balagtas upang maging inspirasyon.</Text>
          <Text style={styles.paragraph}>6. Tapusin ang pagsulat ng tula.</Text>
        </View>

        {/* REBISYON */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>REBISYON NG TULA</Text>
          <Text style={styles.paragraph}>
            Balikan ang sinulat na tula, muling basahin ito at gawan ng rebisyon sa mga saknong o taludtod na kailangan ng pagbabago gaya ng salitang ginamit, i-review ang pagtutuldik sa mga homograpo, tugmaan at iba pang elemento at sangkap ng tula.
          </Text>
        </View>

      </ScrollView>

      {/* FOOTER BUTTON */}
      <Pressable style={styles.backButton} onPress={() => router.back()}>
        <Text style={styles.backText}>Bumalik</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F3F4F6", paddingHorizontal: 16 },
  header: { marginTop: 60, marginBottom: 20 },
  unitText: { fontSize: 13, fontWeight: "700", color: "#2563EB" },
  title: { fontSize: 22, fontWeight: "900", color: "#111", lineHeight: 28 },
  card: { backgroundColor: "#FFF", borderRadius: 18, padding: 20, marginBottom: 16, elevation: 2 },
  sectionTitle: { fontSize: 18, fontWeight: "800", color: "#1F2937", marginBottom: 10, textTransform: "uppercase" },
  subSectionTitle: { fontSize: 16, fontWeight: "700", color: "#374151", marginBottom: 8 },
  paragraph: { fontSize: 15, lineHeight: 22, color: "#4B5563", marginBottom: 10, textAlign: "justify" },
  emphasisText: { fontSize: 15, fontWeight: "700", color: "#2563EB", textAlign: "center", marginVertical: 10 },
  boldText: { fontWeight: "700", color: "#111" },
  guideBox: { backgroundColor: "#EFF6FF", padding: 15, borderRadius: 12, marginTop: 10 },
  guideTitle: { fontWeight: "700", marginBottom: 5, color: "#1E40AF" },
  guideText: { fontSize: 14, color: "#1E40AF", marginBottom: 4 },
  
  // 3. Updated video styling
  videoWrapper: { height: 200, borderRadius: 12, overflow: "hidden", marginVertical: 12, backgroundColor: "#000" },
  video: { flex: 1, width: "100%", height: "100%" },

  table: { marginTop: 10, borderWidth: 1, borderColor: "#E5E7EB", borderRadius: 8, overflow: "hidden" },
  tableRowHeader: { flexDirection: "row", backgroundColor: "#F9FAFB", padding: 10 },
  tableRow: { flexDirection: "row", padding: 10, borderTopWidth: 1, borderTopColor: "#E5E7EB" },
  tableHeaderCell: { flex: 1, fontWeight: "700", fontSize: 14 },
  tableCell: { flex: 2, fontSize: 13, color: "#4B5563" },
  tableCellBold: { flex: 1, fontWeight: "700", fontSize: 14 },
  wordLabel: { fontSize: 17, fontWeight: "800", color: "#2563EB", marginBottom: 5 },
  meaningText: { fontSize: 14, color: "#6B7280", fontStyle: "italic", marginBottom: 10 },
  exampleContainer: { marginVertical: 10 },
  imageWrapper: { width: "100%", height: 160, borderRadius: 12, overflow: "hidden", backgroundColor: "#F3F4F6" },
  image: { width: "100%", height: "100%" },
  exampleTextContainer: { padding: 10, backgroundColor: "#F9FAFB", borderBottomLeftRadius: 12, borderBottomRightRadius: 12, borderLeftWidth: 4, borderLeftColor: "#2563EB" },
  halimbawaLabel: { fontSize: 12, fontWeight: "700", color: "#2563EB" },
  halimbawaText: { fontSize: 14, color: "#374151", fontStyle: "italic" },
  divider: { height: 1, backgroundColor: "#E5E7EB", marginVertical: 20 },
  noImageBox: { flex: 1, justifyContent: "center", alignItems: "center" },
  noImageText: { color: "#9CA3AF", fontSize: 12 },
  backButton: { position: "absolute", bottom: 20, left: 16, right: 16, backgroundColor: "#111", padding: 18, borderRadius: 16, alignItems: "center" },
  backText: { color: "#FFF", fontWeight: "700", fontSize: 16 },
});