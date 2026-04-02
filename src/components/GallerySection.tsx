import { motion } from "framer-motion";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import gallery5 from "@/assets/gallery-5.jpg";
import gallery6 from "@/assets/gallery-6.jpg";

const artworks = [
  { src: gallery1, title: "Watercolor Dreams", category: "Watercolor", w: 640, h: 800 },
  { src: gallery2, title: "Portrait Study", category: "Oil Painting", w: 640, h: 640 },
  { src: gallery3, title: "Golden Horizon", category: "Landscape", w: 800, h: 640 },
  { src: gallery4, title: "Rose Garden", category: "Watercolor", w: 640, h: 800 },
  { src: gallery5, title: "Still Life", category: "Pencil Sketch", w: 640, h: 640 },
  { src: gallery6, title: "Blue & Gold", category: "Abstract", w: 800, h: 640 },
];

const GallerySection = () => {
  return (
    <section id="gallery" className="py-20 md:py-28 bg-beige">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="font-body text-sm tracking-[0.3em] uppercase text-accent mb-3">
            Student & Faculty Works
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary">
            Our Art Gallery
          </h2>
        </motion.div>

        {/* Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {artworks.map((art, i) => (
            <motion.div
              key={art.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="break-inside-avoid group relative rounded-lg overflow-hidden cursor-pointer"
            >
              <img
                src={art.src}
                alt={art.title}
                loading="lazy"
                width={art.w}
                height={art.h}
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/60 transition-all duration-500 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 text-center">
                  <p className="font-heading text-xl text-primary-foreground font-semibold mb-1">
                    {art.title}
                  </p>
                  <p className="font-body text-sm text-primary-foreground/80">
                    {art.category}
                  </p>
                  <span className="inline-block mt-3 px-4 py-1.5 border border-primary-foreground/50 text-primary-foreground font-body text-xs tracking-wider rounded-full">
                    View Artwork
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
