import { motion } from "framer-motion";
import { Palette, PenTool, Droplets, Baby } from "lucide-react";

const courses = [
  {
    icon: PenTool,
    title: "Sketching & Drawing",
    description: "Master the foundations of art with pencil, charcoal, and ink techniques guided by expert instructors.",
    color: "text-teal",
  },
  {
    icon: Palette,
    title: "Painting & Acrylics",
    description: "Explore vibrant worlds of color through acrylic and tempera painting in a supportive studio environment.",
    color: "text-accent",
  },
  {
    icon: Droplets,
    title: "Oil & Watercolor Art",
    description: "Dive deep into classical oil painting and delicate watercolor techniques used by the masters.",
    color: "text-deep-blue",
  },
  {
    icon: Baby,
    title: "Kids Art Classes",
    description: "Nurture young creativity with fun, age-appropriate art activities that build confidence and imagination.",
    color: "text-pastel-pink",
  },
];

const CoursesSection = () => {
  return (
    <section id="courses" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="font-body text-sm tracking-[0.3em] uppercase text-accent mb-3">
            What We Teach
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary">
            Our Courses
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {courses.map((course, i) => (
            <motion.div
              key={course.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              viewport={{ once: true }}
              className="group bg-card rounded-xl p-8 border border-border hover:shadow-xl hover:-translate-y-2 transition-all duration-500 cursor-pointer"
            >
              <div className={`${course.color} mb-5`}>
                <course.icon size={36} strokeWidth={1.5} />
              </div>
              <h3 className="font-heading text-xl font-semibold text-primary mb-3">
                {course.title}
              </h3>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                {course.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoursesSection;
