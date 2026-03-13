import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import BackToTop from "@/components/BackToTop";
import { Trash2, Upload, Image, Film, PartyPopper, MapPin } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useNavigate } from "react-router-dom";

type GalleryItem = { id: string; url: string; category: string };

const categories = [
  { key: "states", label: "State Images", icon: MapPin },
  { key: "art", label: "Art Gallery", icon: Image },
  { key: "festivals", label: "Festival Gallery", icon: PartyPopper },
  { key: "videos", label: "Videos", icon: Film },
];

export default function AdminPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("states");
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [urlInput, setUrlInput] = useState("");

  useEffect(() => {
    if (!user?.isAdmin) { navigate("/home"); return; }
    const stored = localStorage.getItem(`tribal_admin_${activeTab}`);
    setItems(stored ? JSON.parse(stored) : []);
  }, [activeTab, user, navigate]);

  const save = (newItems: GalleryItem[]) => {
    setItems(newItems);
    localStorage.setItem(`tribal_admin_${activeTab}`, JSON.stringify(newItems));
  };

  const addItem = () => {
    if (!urlInput.trim()) return;
    const newItem: GalleryItem = { id: Date.now().toString(), url: urlInput.trim(), category: activeTab };
    save([...items, newItem]);
    setUrlInput("");
  };

  const removeItem = (id: string) => save(items.filter((i) => i.id !== id));

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <BackToTop />

      <section className="pt-24 pb-8">
        <div className="container mx-auto px-4">
          <h1 className="font-heading font-black text-3xl md:text-4xl text-accent mb-2">Admin Dashboard</h1>
          <p className="text-muted-foreground">Manage website content and galleries</p>
        </div>
      </section>

      <section className="pb-20">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Tabs */}
          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveTab(cat.key)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-heading text-sm font-medium transition-colors ${
                  activeTab === cat.key
                    ? "bg-accent text-accent-foreground"
                    : "bg-muted text-muted-foreground hover:text-foreground"
                }`}
              >
                <cat.icon className="w-4 h-4" />
                {cat.label}
              </button>
            ))}
          </div>

          {/* Upload */}
          <div className="bg-card border border-border rounded-xl p-6 mb-8">
            <h3 className="font-heading font-semibold text-foreground mb-4">
              Add {activeTab === "videos" ? "Video" : "Image"} URL
            </h3>
            <div className="flex gap-3">
              <input
                type="text"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                placeholder={`Paste ${activeTab === "videos" ? "video" : "image"} URL here...`}
                className="flex-1 bg-muted border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
              />
              <button
                onClick={addItem}
                className="px-6 py-3 tribal-gradient-gold text-accent-foreground font-heading font-bold rounded-lg hover:opacity-90 transition-opacity flex items-center gap-2"
              >
                <Upload className="w-4 h-4" /> Add
              </button>
            </div>
          </div>

          {/* Items Grid */}
          {items.length === 0 ? (
            <div className="text-center py-16 text-muted-foreground">
              <Image className="w-12 h-12 mx-auto mb-4 opacity-40" />
              <p>No items yet. Add URLs above to manage content.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {items.map((item) => (
                <div key={item.id} className="bg-card border border-border rounded-xl overflow-hidden group relative">
                  {activeTab === "videos" ? (
                    <div className="aspect-video bg-muted flex items-center justify-center">
                      <Film className="w-10 h-10 text-muted-foreground" />
                    </div>
                  ) : (
                    <img src={item.url} alt="" className="w-full h-40 object-cover" onError={(e) => { (e.target as HTMLImageElement).src = "/placeholder.svg"; }} />
                  )}
                  <div className="p-3 flex items-center justify-between">
                    <p className="text-xs text-muted-foreground truncate flex-1">{item.url}</p>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="ml-2 text-tribal-red hover:text-destructive transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
