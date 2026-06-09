import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah & Michael",
    role: "Wedding Clients",
    content:
      "Maado Motions captured our wedding day so beautifully we cried watching the video. Every moment, every emotion — perfectly preserved. The team was professional, discreet, and incredibly talented.",
    rating: 5,
  },
  {
    name: "James Okonkwo",
    role: "Brand Manager, Luxe Hotels",
    content:
      "We've worked with many photographers over the years, but none match the quality and artistry Maado Motions delivers. Our hotel's brand imagery has never looked better.",
    rating: 5,
  },
  {
    name: "Amina Bello",
    role: "Fashion Designer",
    content:
      "The fashion editorial shoot exceeded all expectations. The lighting, composition, and attention to detail brought my collection to life. These images launched my brand into a new market.",
    rating: 5,
  },
  {
    name: "David & Chioma",
    role: "Anniversary Portrait",
    content:
      "Our 10-year anniversary portraits are absolutely stunning. The team made us feel so comfortable and the golden hour shots are magazine-worthy. Already booked them for our next milestone!",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section className="bg-secondary py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-gold">
            Client Love
          </p>
          <h2 className="font-serif text-4xl text-foreground sm:text-5xl">
            Testimonials
          </h2>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative rounded-lg border border-border bg-card p-6"
            >
              <Quote className="absolute right-4 top-4 h-8 w-8 text-gold/20" />
              <div className="mb-3 flex gap-0.5">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-gold text-gold"
                  />
                ))}
              </div>
              <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                "{t.content}"
              </p>
              <div>
                <p className="font-medium text-foreground">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
