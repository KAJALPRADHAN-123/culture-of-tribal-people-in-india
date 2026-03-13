import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import { MapPin, ChevronDown, ChevronUp, Utensils, Languages, Palette, Music } from "lucide-react";

const statesData = [
  { state: "Odisha", tribes: ["Santhal", "Kondh", "Bonda", "Juang", "Saora"], food: "Mandia Pakhala, Bamboo Shoot Curry", language: "Santhali, Kui, Bonda", art: "Saura painting, Dokra metalcraft", dance: "Ghumura, Dalkhai, Chhau", mapQuery: "Odisha,India" },
  { state: "Jharkhand", tribes: ["Munda", "Oraon", "Ho", "Santhal", "Birhor"], food: "Dhuska, Rugda, Litti Chokha", language: "Mundari, Kurukh, Ho", art: "Khovar and Sohrai painting", dance: "Karma, Jadur, Paika", mapQuery: "Jharkhand,India" },
  { state: "Assam", tribes: ["Bodo", "Mishing", "Karbi", "Dimasa", "Rabha"], food: "Rice Beer, Fish dishes, Khar", language: "Bodo, Mishing, Karbi", art: "Bamboo and cane craft, Weaving", dance: "Bihu, Bagurumba, Bhortal", mapQuery: "Assam,India" },
  { state: "Chhattisgarh", tribes: ["Gond", "Baiga", "Bhil", "Korwa", "Kamar"], food: "Farra, Chousela, Bore Baasi", language: "Gondi, Halbi, Chhattisgarhi", art: "Gond painting, Bell metal craft", dance: "Panthi, Karma, Raut Nacha", mapQuery: "Chhattisgarh,India" },
  { state: "Madhya Pradesh", tribes: ["Bhil", "Gond", "Kol", "Korku", "Baiga"], food: "Bafauri, Dal Bati, Malpua", language: "Bhili, Gondi, Korku", art: "Gond art, Pithora painting", dance: "Karma, Matki, Grida", mapQuery: "Madhya+Pradesh,India" },
  { state: "Rajasthan", tribes: ["Bhil", "Meena", "Garasia", "Saharia", "Damor"], food: "Dal Baati Churma, Ker Sangri", language: "Bhili, Mewari, Wagdi", art: "Pithora painting, Mandna art", dance: "Ghoomar, Kalbelia, Gavari", mapQuery: "Rajasthan,India" },
  { state: "Gujarat", tribes: ["Bhil", "Rathwa", "Dhodia", "Warli", "Gamit"], food: "Rotla, Ringna Batata Shaak", language: "Bhili, Gamit, Warli", art: "Warli painting, Rogan art", dance: "Garba, Tippani, Dangi", mapQuery: "Gujarat,India" },
  { state: "Maharashtra", tribes: ["Warli", "Bhil", "Mahadeo Koli", "Thakar", "Katkari"], food: "Bhakri, Zunka, Pitla", language: "Warli, Bhili, Marathi", art: "Warli painting", dance: "Tarpa, Dhangari Gaja, Lavani", mapQuery: "Maharashtra,India" },
  { state: "Nagaland", tribes: ["Angami", "Ao", "Sema", "Konyak", "Lotha"], food: "Smoked pork, Bamboo steamed fish, Axone", language: "Angami, Ao, Sema", art: "Wood carving, Shawl weaving", dance: "Chang Lo, War Dance", mapQuery: "Nagaland,India" },
  { state: "Meghalaya", tribes: ["Khasi", "Garo", "Jaintia"], food: "Jadoh, Tungrymbai, Doh Khlieh", language: "Khasi, Garo, Pnar", art: "Bamboo craft, Cane weaving", dance: "Nongkrem, Wangala", mapQuery: "Meghalaya,India" },
  { state: "Mizoram", tribes: ["Mizo", "Chakma", "Lai", "Mara"], food: "Bai, Zu (rice wine), Sawhchiar", language: "Mizo, Chakma, Lai", art: "Bamboo craft, Puanchei weaving", dance: "Cheraw (Bamboo dance), Khuallam", mapQuery: "Mizoram,India" },
  { state: "Manipur", tribes: ["Naga", "Kuki", "Meitei", "Zomi"], food: "Eromba, Singju, Chamthong", language: "Manipuri, Thadou, Naga", art: "Pottery, Weaving, Cane craft", dance: "Lai Haraoba, Thang-Ta", mapQuery: "Manipur,India" },
  { state: "Tripura", tribes: ["Tripuri", "Reang", "Jamatia", "Chakma"], food: "Chakhwi, Gudok, Awandru", language: "Kokborok, Bishnupriya Manipuri", art: "Bamboo craft, Risa textile", dance: "Hojagiri, Garia", mapQuery: "Tripura,India" },
  { state: "Arunachal Pradesh", tribes: ["Apatani", "Nyishi", "Adi", "Monpa", "Galo"], food: "Thukpa, Apong (rice beer), Pika Pila", language: "Apatani, Nyishi, Adi", art: "Mask making, Carpet weaving", dance: "Ponung, Bardo Chham", mapQuery: "Arunachal+Pradesh,India" },
  { state: "Kerala", tribes: ["Paniya", "Kurumba", "Irula", "Muduga", "Kadar"], food: "Puttu, Kappa, Forest honey", language: "Paniya, Kurumba, Irula", art: "Bamboo craft, Mural painting", dance: "Theyyam, Gadhika", mapQuery: "Kerala,India" },
  { state: "Tamil Nadu", tribes: ["Toda", "Irula", "Kota", "Kurumba", "Paliyan"], food: "Puttu, Koozh, Forest greens", language: "Toda, Irula, Kota", art: "Toda embroidery", dance: "Karagattam, Kummi", mapQuery: "Tamil+Nadu,India" },
  { state: "Karnataka", tribes: ["Soliga", "Jenukuruba", "Koraga", "Hasalaru"], food: "Ragi Mudde, Bisi Bele Bath", language: "Soliga, Koraga, Tulu", art: "Tribal wall painting", dance: "Kamsale, Dollu Kunitha", mapQuery: "Karnataka,India" },
  { state: "Andhra Pradesh", tribes: ["Chenchu", "Koya", "Savara", "Yerukala"], food: "Bamboo Chicken, Jonna Roti", language: "Chenchu, Koya, Savara", art: "Tribal pottery, Dhokra", dance: "Kolattam, Dappu", mapQuery: "Andhra+Pradesh,India" },
  { state: "West Bengal", tribes: ["Santhal", "Munda", "Oraon", "Lodha", "Toto"], food: "Handia (rice beer), Mahua", language: "Santhali, Mundari", art: "Patachitra, Dokra", dance: "Santhal dance, Chhau", mapQuery: "West+Bengal,India" },
  { state: "Telangana", tribes: ["Gond", "Lambada", "Koya", "Chenchu"], food: "Jonna Roti, Garijelu", language: "Gondi, Lambadi", art: "Lambadi embroidery, Gond art", dance: "Gusadi, Lambadi dance", mapQuery: "Telangana,India" },
];

export default function StatesPage() {
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <BackToTop />

      <section className="pt-24 pb-12 tribal-gradient">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-heading font-black text-4xl md:text-5xl text-primary-foreground mb-4">
            States & Their Tribes
          </h1>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto">
            Explore the rich diversity of tribal communities across 20 Indian states
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid gap-4">
            {statesData.map((s, i) => (
              <div key={s.state} className="bg-card border border-border rounded-xl overflow-hidden hover-lift">
                <button
                  onClick={() => setExpanded(expanded === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left"
                >
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-accent flex-shrink-0" />
                    <div>
                      <h3 className="font-heading font-bold text-lg text-foreground">{s.state}</h3>
                      <p className="text-muted-foreground text-sm">{s.tribes.join(", ")}</p>
                    </div>
                  </div>
                  {expanded === i ? <ChevronUp className="w-5 h-5 text-accent" /> : <ChevronDown className="w-5 h-5 text-muted-foreground" />}
                </button>

                {expanded === i && (
                  <div className="border-t border-border p-5 animate-fade-in space-y-6">
                    {/* Map */}
                    <div className="rounded-lg overflow-hidden h-64">
                      <iframe
                        title={`Map of ${s.state}`}
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        loading="lazy"
                        src={`https://www.google.com/maps?q=${s.mapQuery}&output=embed`}
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="bg-muted rounded-lg p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <Utensils className="w-4 h-4 text-accent" />
                          <h4 className="font-heading font-semibold text-foreground">Tribal Food</h4>
                        </div>
                        <p className="text-muted-foreground text-sm">{s.food}</p>
                      </div>
                      <div className="bg-muted rounded-lg p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <Languages className="w-4 h-4 text-accent" />
                          <h4 className="font-heading font-semibold text-foreground">Tribal Language</h4>
                        </div>
                        <p className="text-muted-foreground text-sm">{s.language}</p>
                      </div>
                      <div className="bg-muted rounded-lg p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <Palette className="w-4 h-4 text-accent" />
                          <h4 className="font-heading font-semibold text-foreground">Tribal Art</h4>
                        </div>
                        <p className="text-muted-foreground text-sm">{s.art}</p>
                      </div>
                      <div className="bg-muted rounded-lg p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <Music className="w-4 h-4 text-accent" />
                          <h4 className="font-heading font-semibold text-foreground">Tribal Dance</h4>
                        </div>
                        <p className="text-muted-foreground text-sm">{s.dance}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
