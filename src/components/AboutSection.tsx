import { motion } from "framer-motion";
import studioImg from "@/assets/studio.jpg";

const AboutSection = () => {
  return (
    <section id="about" className="py-20 md:py-28 bg-beige">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img
              src={studioImg}
              alt="Our art studio classroom"
              loading="lazy"
              width={800}
              height={512}
              className="rounded-xl w-full h-auto shadow-lg"
            />
            {/* Decorative frame */}
            <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-accent rounded-xl -z-10" />
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <p className="font-body text-sm tracking-[0.3em] uppercase text-accent mb-3">
              Our Story
            </p>
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary mb-6 leading-tight">
              We Believe Every Child
              <br />
              <span className="italic font-normal">Is an Artist</span>
            </h2>
            <p className="font-body text-base text-muted-foreground leading-relaxed mb-5">
              Founded with a passion for nurturing creativity, Colors & Shades
              has been a sanctuary for aspiring artists of all ages. Our
              experienced instructors guide each student on a personal journey
              through the world of drawing and painting.
            </p>
            <p className="font-body text-base text-muted-foreground leading-relaxed mb-8">
              From tiny hands making their first brushstrokes to seasoned
              enthusiasts refining their craft, our warm studio environment
              inspires everyone to discover the artist within.
            </p>
            <a
              href="#contact"
              className="inline-block px-8 py-3.5 bg-accent text-accent-foreground font-body text-sm font-medium rounded-full hover:bg-gold-light transition-colors tracking-wide"
            >
              Learn More About Us
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
