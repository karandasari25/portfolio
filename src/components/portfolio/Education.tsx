import { motion } from "framer-motion";
import { GraduationCap, School, Award } from "lucide-react";

const educationData = [
  {
    icon: GraduationCap,
    institution: "Amrita Vishwa Vidyapeetham",
    degree: "BTech CSE – AI",
    details: "CGPA: 7.13",
    period: "2023–Present",
  },
  {
    icon: School,
    institution: "Narayana Junior College",
    degree: "Class XII",
    details: "94.1%",
    period: "2022",
  },
  {
    icon: Award,
    institution: "Narayana School",
    degree: "Class X",
    details: "100%",
    period: "2020",
  },
];

export const Education = () => {
  return (
    <section id="education" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background glow */}
      <div className="glow-orb w-[400px] h-[400px] bg-primary/10 -top-20 -right-20" />

      <div className="container relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-mono text-primary mb-3 tracking-widest uppercase">04 — Education</p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            Academic <span className="text-gradient">Journey</span>
          </h2>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-6 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-border to-transparent" />

            <div className="space-y-8">
              {educationData.map((item, index) => (
                <motion.div
                  key={item.institution}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="relative flex items-start gap-6"
                >
                  {/* Timeline dot */}
                  <div className="relative z-10 flex-shrink-0">
                    <div className="w-12 h-12 md:w-16 md:h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/30 flex items-center justify-center shadow-glow">
                      <item.icon className="w-5 h-5 md:w-6 md:h-6 text-primary" />
                    </div>
                  </div>

                  {/* Content card */}
                  <div className="flex-1 pt-1 md:pt-2">
                    <div className="group p-5 md:p-6 rounded-2xl bg-gradient-card border border-border hover:border-primary/40 transition-smooth">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-3">
                        <h3 className="font-semibold text-lg md:text-xl text-foreground">
                          {item.institution}
                        </h3>
                        <span className="text-xs font-mono px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 w-fit">
                          {item.period}
                        </span>
                      </div>
                      <p className="text-primary font-medium mb-1">{item.degree}</p>
                      <p className="text-sm text-muted-foreground">{item.details}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
