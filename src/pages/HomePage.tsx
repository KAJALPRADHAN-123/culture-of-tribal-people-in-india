import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import heroImg from "@/assets/hero-tribal.jpg";
import warliImg from "@/assets/warli-art.jpg";
import { MapPin, Palette, PartyPopper } from "lucide-react";

const exploreCards = [
  { to: "/states", icon: MapPin, title: "States & Their Tribes", desc: "Explore 20+ states and their indigenous communities", color: "tribal-gradient" },
  { to: "/art-dance", icon: Palette, title: "Art & Dance", desc: "Discover Warli, Gond art and traditional tribal dances", color: "tribal-gradient-warm" },
  { to: "/festivals", icon: PartyPopper, title: "Festivals", desc: "Experience vibrant tribal festivals and celebrations", color: "tribal-gradient-gold" },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <BackToTop />

      {/* Hero */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <img src={heroImg} alt="Tribal culture hero" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-background/60" />
        <div className="relative z-10 text-center px-4 animate-fade-up">
          <h1 className="font-heading font-black text-4xl md:text-6xl lg:text-7xl text-gradient-gold mb-4">
            Culture of Tribal People in India
          </h1>
          <p className="text-foreground text-lg md:text-xl max-w-2xl mx-auto opacity-90">
            A journey into the rich heritage, traditions, and artistry of India's indigenous communities
          </p>
          <Link
            to="/states"
            className="inline-block mt-8 px-8 py-3 tribal-gradient-gold text-accent-foreground font-heading font-bold rounded-full hover:opacity-90 transition-opacity text-lg"
          >
            Start Exploring
          </Link>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20 tribal-pattern">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-accent text-center mb-10">
            Understanding India's Tribal Heritage
          </h2>
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div className="image-zoom rounded-xl overflow-hidden">
              <img src={warliImg} alt="Warli art" className="w-full h-80 object-cover" />
            </div>
            <div className="space-y-4 text-foreground leading-relaxed text-sm md:text-base">
              <p>India is home to over 700 tribal communities, making it one of the most ethnically diverse nations on Earth. These indigenous groups, known as Adivasis, have inhabited the subcontinent for thousands of years, predating many of the civilizations that later emerged.</p>
              <p>Tribal communities form approximately 8.6% of India's population, scattered across dense forests, hill regions, and remote areas. Each tribe possesses its own unique language, customs, rituals, and artistic traditions that have been passed down through generations.</p>
              <p>Their deep connection with nature is central to their identity — forests are not just resources but sacred spaces, rivers are revered as lifelines, and the land is considered a living entity to be respected rather than exploited.</p>
            </div>
          </div>
          <div className="mt-10 space-y-4 text-foreground leading-relaxed text-sm md:text-base">
            <p>Tribal art forms like Warli painting from Maharashtra, Gond art from Madhya Pradesh, and Pattachitra from Odisha are celebrated worldwide for their intricate patterns and profound symbolism. These art forms often depict daily life, nature, deities, and cosmic themes using natural pigments and organic materials.</p>
            <p>Music and dance are the heartbeat of tribal culture. Every festival, harvest, marriage, and community gathering is accompanied by rhythmic drumbeats, folk songs, and group dances that tell stories of creation, survival, and celebration. Instruments like the mandar, nagara, and tumdak are integral to tribal musical traditions.</p>
            <p>The tribal way of life emphasizes community over individuality. Decisions are made collectively in village councils, resources are shared, and knowledge about medicinal plants, agriculture, and forest management is passed orally from elders to youth. This communal harmony extends to their relationship with the environment.</p>
            <p>Despite facing challenges of modernization, displacement, and cultural erosion, tribal communities continue to preserve their traditions with remarkable resilience. Government initiatives, cultural organizations, and the tribes themselves work tirelessly to document, protect, and promote their invaluable heritage.</p>
            <p>Understanding tribal culture is essential to understanding India itself. These communities represent the oldest continuous cultural traditions on the subcontinent, offering wisdom about sustainable living, artistic expression, and social harmony that is increasingly relevant in the modern world.</p>
            <p>From the Bonda tribe of Odisha known for their distinctive bead jewelry to the Bhil tribe of Rajasthan famous for their Pithora paintings, from the Khasi tribe of Meghalaya with their matrilineal society to the Toda tribe of Tamil Nadu with their unique embroidery — each tribal group adds a unique thread to India's cultural tapestry.</p>
          </div>
        </div>
      </section>

      {/* Explore Cards */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-accent text-center mb-12">
            Explore Tribal Culture
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {exploreCards.map((card) => (
              <Link
                key={card.to}
                to={card.to}
                className="group hover-lift rounded-xl overflow-hidden border border-border bg-card"
              >
                <div className={`${card.color} h-32 flex items-center justify-center`}>
                  <card.icon className="w-12 h-12 text-primary-foreground group-hover:scale-110 transition-transform" />
                </div>
                <div className="p-6">
                  <h3 className="font-heading font-bold text-xl text-foreground mb-2">{card.title}</h3>
                  <p className="text-muted-foreground text-sm">{card.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
