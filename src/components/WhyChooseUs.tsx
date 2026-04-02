import { motion } from "framer-motion";
import { Award, Users, Sparkles, IndianRupee } from "lucide-react";

const reasons = [
  { icon: Award, title: "Experienced Teachers", desc: "Learn from professional artists with years of teaching expertise." },
  { icon: Users, title: "Personalized Learning", desc: "Small batch sizes ensuring individual attention for every student." },
  { icon: Sparkles, title: "Creative Environment", desc: "A warm, inspiring studio designed to unleash your imagination." },
  { icon: IndianRupee, title: "Affordable Courses", desc: "Premium art education at prices accessible to every family." },
];

const WhyChooseUs = () => {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="font-body text-sm tracking-[0.3em] uppercase text-accent mb-3">
            Why Us
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary">
            Why Choose Colors & Shades
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/15 text-accent mb-5">
                <r.icon size={28} strokeWidth={1.5} />
              </div>
              <h3 className="font-heading text-lg font-semibold text-primary mb-2">
                {r.title}
              </h3>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                {r.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
