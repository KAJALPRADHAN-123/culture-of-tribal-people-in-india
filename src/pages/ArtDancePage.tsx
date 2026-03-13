import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import Lightbox from "@/components/Lightbox";
import santhalImg from "@/assets/santhal-dance.jpg";
import bihuImg from "@/assets/bihu-dance.jpg";
import ghumuraImg from "@/assets/ghumura-dance.jpg";
import karmaImg from "@/assets/karma-dance.jpg";
import warliImg from "@/assets/warli-art.jpg";
import gondImg from "@/assets/gond-art.jpg";

const galleryImages = [
  { src: santhalImg, title: "Santhal Dance" },
  { src: bihuImg, title: "Bihu Dance" },
  { src: ghumuraImg, title: "Ghumura Dance" },
  { src: karmaImg, title: "Karma Dance" },
  { src: warliImg, title: "Warli Art" },
  { src: gondImg, title: "Gond Art" },
];

export default function ArtDancePage() {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const imgs = galleryImages.map((g) => g.src);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <BackToTop />

      <section className="pt-24 pb-12 tribal-gradient-warm">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-heading font-black text-4xl md:text-5xl text-primary-foreground mb-4">
            Tribal Art & Dance
          </h1>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto">
            The vibrant artistic expressions and rhythmic traditions of India's tribal communities
          </p>
        </div>
      </section>

      <section className="py-16 tribal-pattern">
        <div className="container mx-auto px-4 max-w-4xl space-y-5 text-foreground leading-relaxed text-sm md:text-base">
          <p>Tribal art in India is one of the oldest and most authentic forms of artistic expression, rooted in centuries of tradition. Unlike classical art forms that evolved in courts and temples, tribal art emerged from the everyday lives of indigenous communities, reflecting their deep spiritual connection with nature, animals, and the cosmos.</p>
          <p>Warli painting, originating from the Warli tribe of Maharashtra, is perhaps the most globally recognized form of Indian tribal art. These simple yet profound white-on-brown paintings depict scenes of daily life — farming, fishing, dancing, and celebrations — using basic geometric shapes like circles, triangles, and lines. The paintings are traditionally created on mud walls of huts using rice paste as pigment.</p>
          <p>Gond art from Madhya Pradesh is characterized by its intricate dot-and-line patterns that bring animals, trees, and deities to life in vibrant colors. Gond artists believe that viewing a good image brings good fortune, making their art both aesthetic and spiritual. The Pardhan Gond community has been particularly instrumental in popularizing this art form globally.</p>
          <p>Tribal wall paintings serve as both decoration and storytelling. In Jharkhand, the Khovar and Sohrai paintings created during marriages and harvests use natural earth pigments to depict fertility symbols, animals, and geometric patterns. These paintings transform simple mud walls into vivid canvases of cultural expression.</p>
          <p>Handicrafts form an essential part of tribal livelihood. Bamboo and cane craft from the northeastern tribes, Dhokra metal casting from Chhattisgarh, and Toda embroidery from Tamil Nadu represent the remarkable skill and creativity of tribal artisans. Each piece carries the cultural identity and stories of its creators.</p>
          <p>The symbolism in tribal art is deeply meaningful. Animals represent various deities and natural forces — the peacock symbolizes rain, the elephant represents strength and wisdom, and the tree of life signifies the interconnection of all living beings. These symbols are not merely decorative; they carry spiritual messages and cultural knowledge.</p>
          <p>Dance in tribal communities is not entertainment but a sacred ritual. Every significant event — birth, marriage, harvest, hunting, and death — has its own specific dance form. These dances are communal activities where the entire village participates, reinforcing social bonds and cultural identity.</p>
          <p>The Santhal dance of Jharkhand and West Bengal is one of the most vibrant tribal dance forms. Performed during the Sohrai and Baha festivals, men and women dance in separate lines, moving rhythmically to the beats of the mandira and tumdak drums. The dance celebrates nature, harvest, and the community's connection to the earth.</p>
          <p>The Karma dance, performed by tribes across Jharkhand, Chhattisgarh, and Madhya Pradesh, is associated with the Karma festival celebrated in the month of Bhadra. Young men and women dance around the Karma tree, singing songs of love, nature, and seasonal change. The dance is both a prayer for good harvest and a celebration of youth.</p>
          <p>The Bihu dance from Assam, performed during the Bohag Bihu festival in April, is a celebration of spring and the Assamese New Year. Young men and women dance in groups, with energetic movements symbolizing joy, love, and the arrival of the planting season. Traditional instruments like the dhol, pepa, and gogona accompany the performances.</p>
          <p>The Ghumura dance from Odisha involves male dancers performing with large drums called ghumura strapped to their chests. This warrior dance combines athletic movements with rhythmic drumming, creating a powerful visual and auditory experience. Originally performed before going to battle, it now celebrates cultural pride.</p>
          <p>Today, tribal art and dance face both challenges and opportunities. While urbanization threatens traditional practices, increased recognition through galleries, festivals, and government initiatives helps preserve these invaluable cultural treasures. Many tribal artists now sell their work internationally, bringing global attention to India's indigenous artistic heritage.</p>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="font-heading font-bold text-3xl text-accent text-center mb-10">
            Art & Dance Gallery
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {galleryImages.map((img, i) => (
              <div
                key={i}
                onClick={() => setLightboxIdx(i)}
                className="cursor-pointer image-zoom rounded-xl overflow-hidden border border-border bg-card group hover-lift"
              >
                <img src={img.src} alt={img.title} className="w-full h-56 object-cover" />
                <div className="p-3 text-center">
                  <p className="font-heading font-semibold text-foreground">{img.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {lightboxIdx !== null && (
        <Lightbox
          images={imgs}
          index={lightboxIdx}
          onClose={() => setLightboxIdx(null)}
          onPrev={() => setLightboxIdx((lightboxIdx - 1 + imgs.length) % imgs.length)}
          onNext={() => setLightboxIdx((lightboxIdx + 1) % imgs.length)}
        />
      )}

      <Footer />
    </div>
  );
}
