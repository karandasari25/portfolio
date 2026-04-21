import { motion } from "framer-motion";
import { Code2, Brain, Rocket, GraduationCap } from "lucide-react";
import profileImg from "@/assets/profile.png";

const highlights = [
  { icon: Code2, label: "Clean Code", desc: "Maintainable, scalable architectures" },
  { icon: Brain, label: "AI-Driven", desc: "RAG, ML, and intelligent systems" },
  { icon: Rocket, label: "Shipped Fast", desc: "From idea to deployment quickly" },
  { icon: GraduationCap, label: "B.Tech CSE-AI", desc: "Amrita Vishwa Vidyapeetham" },
];

export const About = () => {
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-mono text-primary mb-3 tracking-widest uppercase">01 — About</p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            A bit <span className="text-gradient">about me</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12 items-center max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-primary rounded-3xl blur-2xl opacity-30 group-hover:opacity-60 transition-smooth" />
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-border bg-gradient-card">
                <img
                  src={profileImg}
                  alt="Dasari Karan portrait"
                  className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent" />
              </div>
              <div className="absolute -bottom-4 -right-4 px-4 py-2 rounded-xl bg-card border border-border shadow-card font-mono text-xs">
                <span className="text-primary">{`{`}</span> CSE-AI <span className="text-accent">2027</span> <span className="text-primary">{`}`}</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-3 space-y-6"
          >
            <p className="text-lg text-muted-foreground leading-relaxed">
              I'm a <span className="text-foreground font-medium">Computer Science undergraduate</span> specializing in
              Artificial Intelligence at Amrita Vishwa Vidyapeetham. I love turning complex ideas into clean,
              functional products — whether that's an AI-powered API or a sleek web interface.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              My focus is on building <span className="text-foreground font-medium">reliable, innovative, and scalable
              software</span> — exploring the intersection of full-stack engineering and applied machine learning.
            </p>

            <div className="grid sm:grid-cols-2 gap-3 pt-4">
              {highlights.map((h, i) => (
                <motion.div
                  key={h.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="group p-4 rounded-xl bg-gradient-card border border-border hover:border-primary/40 transition-smooth"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 group-hover:bg-primary/20 transition-bounce">
                      <h.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-sm">{h.label}</h3>
                      <p className="text-xs text-muted-foreground mt-0.5">{h.desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
