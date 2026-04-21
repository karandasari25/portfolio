import { motion } from "framer-motion";
import { Code, Globe, Cloud, Wrench, Brain } from "lucide-react";

const categories = [
  {
    icon: Code,
    title: "Languages",
    skills: ["Python", "Java", "SQL", "JavaScript"],
    color: "primary",
  },
  {
    icon: Globe,
    title: "Web",
    skills: ["ReactJS", "HTML/CSS", "FastAPI", "Tailwind"],
    color: "accent",
  },
  {
    icon: Brain,
    title: "AI / ML",
    skills: ["Pandas", "NumPy", "scikit-learn", "RAG"],
    color: "primary",
  },
  {
    icon: Cloud,
    title: "Backend & Cloud",
    skills: ["REST APIs", "Azure", "Docker", "CI/CD"],
    color: "accent",
  },
  {
    icon: Wrench,
    title: "Tools",
    skills: ["Git", "GitHub", "VS Code", "n8n"],
    color: "primary",
  },
];

export const Skills = () => {
  return (
    <section id="skills" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="glow-orb w-[400px] h-[400px] bg-primary/10 top-20 right-0" />

      <div className="container relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-mono text-primary mb-3 tracking-widest uppercase">02 — Skills</p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            My <span className="text-gradient">tech toolkit</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            Technologies and tools I use to bring ideas to life.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative p-6 rounded-2xl bg-gradient-card border border-border hover:border-primary/40 hover:-translate-y-1 transition-smooth shadow-card"
            >
              <div className="absolute inset-0 rounded-2xl bg-gradient-primary opacity-0 group-hover:opacity-5 transition-smooth" />

              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${cat.color === "primary" ? "bg-primary/10 text-primary" : "bg-accent/10 text-accent"} group-hover:scale-110 transition-bounce`}>
                <cat.icon className="w-6 h-6" />
              </div>

              <h3 className="font-semibold text-lg mb-4">{cat.title}</h3>

              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 text-xs font-medium rounded-lg bg-secondary/60 text-foreground/80 border border-border hover:border-primary/40 hover:text-primary transition-smooth cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
