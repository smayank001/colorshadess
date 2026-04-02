import { motion } from "framer-motion";

const CTASection = () => {
  return (
    <section className="py-20 md:py-28 bg-beige relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 left-0 w-64 h-64 rounded-full bg-peach/20 blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-teal/15 blur-3xl translate-x-1/3 translate-y-1/3" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto"
        >
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary mb-6 leading-tight">
            Start Your Artistic
            <br />
            <span className="italic font-normal text-accent">Journey Today</span>
          </h2>
          <p className="font-body text-base text-muted-foreground mb-10 leading-relaxed">
            Join hundreds of students who have discovered the joy of art at
            Colors & Shades. Your masterpiece awaits.
          </p>
          <a
            href="#contact"
            className="inline-block px-10 py-4 bg-accent text-accent-foreground font-body text-sm font-semibold rounded-full hover:bg-gold-light transition-colors tracking-wider shadow-lg"
          >
            Enroll Now
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
