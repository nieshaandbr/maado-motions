import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn } from "lucide-react";

const categories = ["All", "Wedding", "Portrait", "Event", "Product", "Aerial", "Food"];

const portfolioItems = [
  { id: 1, title: "Eternal Vows", category: "Wedding", image: "/src/assets/portfolio-wedding.jpg", size: "tall" },
  { id: 2, title: "Golden Hour Portrait", category: "Portrait", image: "/src/assets/portfolio-portrait.jpg", size: "tall" },
  { id: 3, title: "Coastal Dreams", category: "Aerial", image: "/src/assets/portfolio-aerial.jpg", size: "wide" },
  { id: 4, title: "Luxury Essence", category: "Product", image: "/src/assets/portfolio-product.jpg", size: "tall" },
  { id: 5, title: "Grand Gala", category: "Event", image: "/src/assets/portfolio-event.jpg", size: "wide" },
  { id: 6, title: "Culinary Art", category: "Food", image: "/src/assets/portfolio-food.jpg", size: "tall" },
];

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightbox, setLightbox] = useState<string | null>(null);

  const filtered = activeCategory === "All"
    ? portfolioItems
    : portfolioItems.filter((item) => item.category === activeCategory);

  return (
    <section id="portfolio" className="bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-gold">
            Our Work
          </p>
          <h2 className="font-serif text-4xl text-foreground sm:text-5xl">
            Portfolio
          </h2>
        </motion.div>

        {/* Category filters */}
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
                activeCategory === cat
                  ? "bg-gold text-primary-foreground"
                  : "border border-border text-muted-foreground hover:border-gold/50 hover:text-gold"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry grid */}
        <motion.div layout className="columns-1 gap-4 sm:columns-2 lg:columns-3">
          <AnimatePresence>
            {filtered.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="mb-4 break-inside-avoid"
              >
                <div
                  className="group relative cursor-pointer overflow-hidden rounded-lg"
                  onClick={() => setLightbox(item.image)}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className={`w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                      item.size === "tall" ? "h-80" : "h-56"
                    }`}
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <p className="text-xs font-medium uppercase tracking-wider text-gold">
                      {item.category}
                    </p>
                    <h3 className="font-serif text-lg text-white">
                      {item.title}
                    </h3>
                  </div>
                  <div className="absolute right-3 top-3 rounded-full bg-white/10 p-2 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                    <ZoomIn className="h-4 w-4 text-white" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4"
            onClick={() => setLightbox(null)}
          >
            <button
              className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white backdrop-blur-sm transition-colors hover:bg-white/20"
              onClick={() => setLightbox(null)}
            >
              <X className="h-6 w-6" />
            </button>
            <img
              src={lightbox}
              alt="Portfolio full view"
              className="max-h-[90vh] max-w-[90vw] rounded-lg object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
