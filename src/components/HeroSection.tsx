import { motion } from "framer-motion";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt="Watercolor background"
          className="w-full h-full object-cover"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-background/60" />
      </div>

      {/* Floating paint shapes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-peach/30 blur-3xl animate-float" />
        <div className="absolute top-40 right-20 w-48 h-48 rounded-full bg-teal/20 blur-3xl animate-float-delayed" />
        <div className="absolute bottom-32 left-1/4 w-40 h-40 rounded-full bg-gold-light/25 blur-3xl animate-float" />
        <div className="absolute bottom-20 right-1/3 w-24 h-24 rounded-full bg-pastel-pink/30 blur-3xl animate-float-delayed" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-body text-sm md:text-base font-medium tracking-[0.3em] uppercase text-accent mb-6"
        >
          Institute of Drawing & Painting
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold text-primary leading-tight mb-6"
        >
          Unleash Your Creativity
          <br />
          <span className="italic font-normal text-accent">
            with Colors & Shades
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="font-body text-base md:text-lg text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Where imagination turns into art, and passion becomes skill.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#courses"
            className="px-8 py-4 bg-primary text-primary-foreground font-body text-sm font-medium rounded-full hover:opacity-90 transition-opacity tracking-wide"
          >
            Explore Courses
          </a>
          <a
            href="#gallery"
            className="px-8 py-4 border-2 border-accent text-accent font-body text-sm font-medium rounded-full hover:bg-accent hover:text-accent-foreground transition-colors tracking-wide"
          >
            View Artwork
          </a>
        </motion.div>
      </div>

      {/* Bottom brush stroke divider */}
      <div className="absolute bottom-0 left-0 right-0 h-16">
        <svg viewBox="0 0 1440 80" className="w-full h-full" preserveAspectRatio="none">
          <path
            d="M0,40 C200,80 400,0 600,40 C800,80 1000,10 1200,50 C1350,30 1440,60 1440,60 L1440,80 L0,80 Z"
            fill="hsl(var(--background))"
          />
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;
