import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import Lightbox from "@/components/Lightbox";
import sarhulImg from "@/assets/sarhul-festival.jpg";
import hornbillImg from "@/assets/hornbill-festival.jpg";
import karmaImg from "@/assets/karma-dance.jpg";

const festivalImages = [
  { src: karmaImg, title: "Karma Festival Celebration" },
  { src: sarhulImg, title: "Sarhul Festival" },
  { src: hornbillImg, title: "Hornbill Festival" },
];

export default function FestivalsPage() {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [slideIdx, setSlideIdx] = useState(0);
  const imgs = festivalImages.map((f) => f.src);

  useEffect(() => {
    const interval = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % festivalImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <BackToTop />

      {/* Slideshow Hero */}
      <section className="pt-16 relative h-[60vh] overflow-hidden">
        {festivalImages.map((img, i) => (
          <img
            key={i}
            src={img.src}
            alt={img.title}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${i === slideIdx ? "opacity-100" : "opacity-0"}`}
          />
        ))}
        <div className="absolute inset-0 bg-background/60" />
        <div className="relative z-10 h-full flex items-center justify-center text-center px-4">
          <div>
            <h1 className="font-heading font-black text-4xl md:text-5xl text-gradient-gold mb-4">
              Tribal Festivals
            </h1>
            <p className="text-foreground/80 max-w-2xl mx-auto text-lg">
              Celebrating life, nature, and community through vibrant tribal traditions
            </p>
          </div>
        </div>
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
          {festivalImages.map((_, i) => (
            <button
              key={i}
              onClick={() => setSlideIdx(i)}
              className={`w-3 h-3 rounded-full transition-colors ${i === slideIdx ? "bg-accent" : "bg-foreground/30"}`}
            />
          ))}
        </div>
      </section>

      <section className="py-16 tribal-pattern">
        <div className="container mx-auto px-4 max-w-4xl space-y-5 text-foreground leading-relaxed text-sm md:text-base">
          <p>Tribal festivals in India are magnificent celebrations that bring entire communities together in a shared expression of joy, gratitude, and spiritual devotion. Unlike urban festivals that have become largely commercialized, tribal festivals remain deeply rooted in their original cultural and spiritual significance.</p>
          <p>The Karma Festival is one of the most widely celebrated tribal festivals across Jharkhand, Chhattisgarh, Madhya Pradesh, and parts of Odisha. Celebrated in the month of Bhadra (August-September), it honors the Karma tree, believed to be a symbol of fate and fortune. Young men ceremonially bring a branch of the Karma tree to the village, and the community dances around it throughout the night.</p>
          <p>During Karma, young unmarried men and women dress in their finest traditional attire, adorned with flowers and ornaments. They sing Karma songs that speak of love, longing, seasons, and the beauty of nature. The festival serves as an important social occasion where young people can meet and interact.</p>
          <p>The Sarhul Festival, celebrated primarily by the Munda, Oraon, and Ho tribes of Jharkhand, marks the beginning of the new year in the tribal calendar. The word "Sarhul" literally means "worship of the Sal tree." The festival is celebrated when the Sal trees bloom, usually in March-April, symbolizing the marriage of the earth and the sky.</p>
          <p>During Sarhul, the village priest (Pahan) performs rituals at the sacred grove (Sarna), offering prayers to the supreme deity for a good harvest and the well-being of the community. Sal flowers are distributed among villagers and placed in the hair of women and girls as a symbol of prosperity and beauty.</p>
          <p>The Hornbill Festival of Nagaland, often called the "Festival of Festivals," is a grand celebration that showcases the cultural heritage of all 16 major Naga tribes. Held annually from December 1-10 at Kisama Heritage Village near Kohima, it features traditional Naga warrior dances, indigenous games, traditional crafts, and culinary festivals.</p>
          <p>Named after the great Indian hornbill, a bird deeply revered in Naga culture and folklore, the festival was started in 2000 to encourage inter-tribal interaction and to preserve Naga heritage. The festival has become a major tourist attraction, drawing visitors from across the world to experience the unique cultural traditions of the Naga people.</p>
          <p>The Madai Festival of Chhattisgarh is celebrated by the Gond and Baiga tribes during the winter months. Villages set up colorful fairs where tribal communities gather for trading, socializing, and celebrating. The festival features ritual worship of clan deities, with elaborate ceremonies conducted by tribal priests.</p>
          <p>Cultural significance of tribal festivals extends far beyond entertainment. These celebrations serve as vital mechanisms for preserving oral history, traditional knowledge, and cultural practices. Through songs, dances, and rituals performed during festivals, younger generations learn about their ancestry, mythology, and the natural world.</p>
          <p>Rituals during tribal festivals often involve offerings to nature deities — the sun, moon, earth, rivers, and forests. Animal sacrifices, though controversial, are considered sacred acts of devotion in many tribal traditions. These rituals reflect the animistic beliefs that form the spiritual foundation of tribal life.</p>
          <p>Dance and music during festivals are not mere performances but spiritual expressions. The rhythmic drumming, communal singing, and synchronized movements create a state of collective ecstasy that tribal communities believe connects them with their ancestors and deities. Every movement has meaning, every beat tells a story.</p>
          <p>Community celebration during festivals reinforces social bonds and collective identity. In a world where tribal communities face increasing pressure from modernization and displacement, festivals serve as anchor points that remind people of who they are and where they come from. They are acts of cultural resistance as much as celebration.</p>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="font-heading font-bold text-3xl text-accent text-center mb-10">Festival Gallery</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {festivalImages.map((img, i) => (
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
