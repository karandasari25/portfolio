import { motion } from "framer-motion";
import { Trophy, Flame, Award, Zap, Cloud, Code2, Brain } from "lucide-react";

const achievements = [
  {
    icon: Trophy,
    title: "National Finalist",
    subtitle: "Hacksagon · HackVyuha · Innofusion · Hyp",
    description: "Prestigious nationwide hackathons",
    tag: "Achievement",
  },
  {
    icon: Flame,
    title: "50-Day Streak Badge",
    subtitle: "LeetCode",
    description: "Earned for consistent daily coding",
    tag: "Coding",
  },
];

const certifications = [
  {
    icon: Brain,
    title: "Introducing Generative AI with AWS",
    subtitle: "Udacity",
    description: "Cloud-based AI and ML fundamentals",
    tag: "Certification",
  },
  {
    icon: Cloud,
    title: "Oracle Cloud Foundations",
    subtitle: "Oracle",
    description: "Cloud infrastructure and services",
    tag: "Certification",
  },
  {
    icon: Code2,
    title: "Programming in Python",
    subtitle: "HackerRank",
    description: "Python programming proficiency",
    tag: "Certification",
  },
];

const allItems = [...achievements, ...certifications];

export const Achievements = () => {
  return (
    <section id="achievements" className="relative py-24 md:py-32 overflow-hidden">
      <div className="glow-orb w-[500px] h-[500px] bg-accent/10 -bottom-40 left-0" />

      <div className="container relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-mono text-primary mb-3 tracking-widest uppercase">05 — Achievements</p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            Milestones & <span className="text-gradient">Certifications</span>
          </h2>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-border to-transparent md:-translate-x-1/2" />

          <div className="space-y-10">
            {allItems.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`relative flex items-start gap-6 md:gap-0 md:grid md:grid-cols-2 ${i % 2 === 0 ? "" : "md:[&>*:first-child]:order-2"}`}
              >
                {/* Dot */}
                <div className="absolute left-6 md:left-1/2 top-6 w-3 h-3 rounded-full bg-primary md:-translate-x-1/2 ring-4 ring-background z-10 shadow-glow" />

                <div className={`md:px-8 ${i % 2 === 0 ? "md:text-right" : "md:text-left"} hidden md:block`} />

                <div className={`pl-16 md:pl-0 ${i % 2 === 0 ? "md:pl-12" : "md:pr-12"}`}>
                  <div className="group p-5 md:p-6 rounded-2xl bg-gradient-card border border-border hover:border-primary/40 hover:-translate-y-1 transition-smooth shadow-card">
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 group-hover:bg-primary/20 transition-bounce">
                        <item.icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-mono px-2.5 py-1 rounded-md bg-secondary/60 border border-border text-muted-foreground">
                        {item.tag}
                      </span>
                    </div>
                    <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
                    <p className="text-sm text-primary mb-2">{item.subtitle}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
