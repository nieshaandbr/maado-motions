import { motion } from "framer-motion";
import { Award, Calendar, Camera, Globe } from "lucide-react";

export function About() {
  return (
    <section id="about" className="bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-gold">
              The Story
            </p>
            <h2 className="font-serif text-4xl text-foreground sm:text-5xl">
              About Maado Motions
            </h2>
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted-foreground">
              <p>
                Founded in 2014, Maado Motions began as a passion project — a
                single camera and an unwavering belief that every moment deserves
                to be remembered beautifully. Today, we've grown into a
                full-service photography and videography studio trusted by
                hundreds of clients across weddings, corporate events, fashion
                brands, and luxury properties.
              </p>
              <p>
                Our philosophy is simple: blend technical mastery with artistic
                intuition. We don't just take photos — we craft visual narratives
                that evoke emotion, tell stories, and stand the test of time.
                Every frame is composed with purpose, every edit is made with
                precision.
              </p>
              <p>
                Led by a team of award-winning photographers and certified drone
                pilots, we bring a diverse skill set to every project. Whether
                it's an intimate portrait session or a multi-day destination
                wedding, we approach each assignment with the same level of care
                and creativity.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                { icon: Calendar, label: "10+ Years" },
                { icon: Camera, label: "500+ Projects" },
                { icon: Award, label: "12 Awards" },
                { icon: Globe, label: "15+ Countries" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col items-center rounded-lg border border-border bg-card p-4 text-center"
                >
                  <stat.icon className="mb-2 h-5 w-5 text-gold" />
                  <span className="text-sm font-semibold text-foreground">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Image grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="aspect-[3/4] overflow-hidden rounded-lg">
                  <img
                    src="/src/assets/portfolio-wedding.jpg"
                    alt="Wedding photography"
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="aspect-square overflow-hidden rounded-lg">
                  <img
                    src="/src/assets/portfolio-fashion.jpg"
                    alt="Fashion photography"
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="aspect-square overflow-hidden rounded-lg">
                  <img
                    src="/src/assets/portfolio-portrait.jpg"
                    alt="Portrait photography"
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="aspect-[3/4] overflow-hidden rounded-lg">
                  <img
                    src="/src/assets/portfolio-event.jpg"
                    alt="Event photography"
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
