import { motion } from "framer-motion";
import {
  Camera,
  Video,
  Users,
  Building2,
  Utensils,
  Plane,
  Check,
} from "lucide-react";
import { Link } from "@tanstack/react-router";

const services = [
  {
    icon: Camera,
    title: "Wedding Photography",
    description:
      "Complete coverage of your special day with cinematic storytelling and timeless portraits.",
    priceFrom: "R2,500",
    duration: "8-12 hours",
    features: [
      "2 photographers",
      "500+ edited photos",
      "Online gallery",
      "Engagement session",
    ],
  },
  {
    icon: Video,
    title: "Wedding Videography",
    description:
      "Cinematic wedding films that capture every emotion, moment, and detail of your celebration.",
    priceFrom: "R3,500",
    duration: "8-12 hours",
    features: [
      "2 videographers",
      "Highlight reel (5-7 min)",
      "Full ceremony edit",
      "Drone footage",
    ],
  },
  {
    icon: Users,
    title: "Portrait Sessions",
    description:
      "Professional portraits for individuals, couples, and families in studio or on location.",
    priceFrom: "R400",
    duration: "1-2 hours",
    features: [
      "Studio or location",
      "20+ edited photos",
      "Wardrobe changes",
      "Online gallery",
    ],
  },
  {
    icon: Building2,
    title: "Corporate & Brand",
    description:
      "Elevate your brand with professional headshots, product photography, and corporate events.",
    priceFrom: "R800",
    duration: "2-4 hours",
    features: [
      "Headshots",
      "Team photos",
      "Product shots",
      "Commercial usage",
    ],
  },
  {
    icon: Utensils,
    title: "Food & Restaurant",
    description:
      "Mouth-watering food photography that makes your dishes irresistible to customers.",
    priceFrom: "R600",
    duration: "2-3 hours",
    features: [
      "Styled dishes",
      "Menu photography",
      "Restaurant interiors",
      "Social media ready",
    ],
  },
  {
    icon: Plane,
    title: "Aerial & Drone",
    description:
      "Breathtaking aerial photography and videography for real estate, events, and landscapes.",
    priceFrom: "R700",
    duration: "1-2 hours",
    features: [
      "Licensed drone pilot",
      "4K video",
      "RAW photos",
      "Quick turnaround",
    ],
  },
];

export function Services() {
  return (
    <section id="services" className="bg-secondary py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-gold">
            What We Offer
          </p>
          <h2 className="font-serif text-4xl text-foreground sm:text-5xl">
            Our Services
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Tailored photography and videography packages designed to capture
            your vision with precision and artistry.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative rounded-lg border border-border bg-card p-6 transition-all hover:border-gold/30"
            >
              <div className="mb-4 inline-flex rounded-lg bg-gold/10 p-3">
                <service.icon className="h-6 w-6 text-gold" />
              </div>
              <h3 className="font-serif text-xl text-card-foreground">
                {service.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {service.description}
              </p>
              <div className="mt-4 flex items-center gap-4 text-sm">
                <span className="font-semibold text-gold">
                  From {service.priceFrom}
                </span>
                <span className="text-muted-foreground">
                  • {service.duration}
                </span>
              </div>
              <ul className="mt-4 space-y-2">
                {service.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2 text-sm text-muted-foreground"
                  >
                    <Check className="h-3.5 w-3.5 text-gold" />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <Link
            to="/booking"
            className="inline-flex items-center gap-2 rounded-md border border-gold bg-transparent px-8 py-4 text-sm font-semibold text-gold transition-all hover:bg-gold hover:text-primary-foreground"
          >
            Get a Custom Quote
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
