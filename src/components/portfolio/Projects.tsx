import { motion } from "framer-motion";
import { Github, ExternalLink, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "Vaidya API",
    subtitle: "Document Analysis RAG Model",
    description:
      "Transforms complex policy documents into actionable insights through contextual retrieval and intelligent search. Built with robust security and scalability for real-world deployment.",
    tech: ["Python", "FastAPI", "FAISS", "Azure", "Docker", "PyPDF"],
    github: "https://github.com/",
    live: "#",
    accent: "primary",
  },
  {
    title: "Swastya",
    subtitle: "Smart Food Wastage Management",
    description:
      "Computer vision system that detects food expiry dates using OpenCV and Tesseract OCR — reducing food wastage by ~60% with automated alerts and recipe recommendations.",
    tech: ["Python", "Flask", "OpenCV", "Tesseract", "SQL", "HTML/CSS"],
    github: "https://github.com/",
    live: "#",
    accent: "accent",
  },
  {
    title: "VakPragna",
    subtitle: "AI Wellness Assistant",
    description:
      "An intelligent wellness assistant combining real-time sentiment analysis and an empathetic GenAI chatbot for personalized emotional support. Features an immersive 3D UI for interactive self-awareness and stress relief.",
    tech: ["Python", "Flask", "MongoDB", "Azure", "Three.js", "WebGL", "TensorFlow", "JavaScript"],
    github: "https://github.com/",
    live: "#",
    accent: "primary",
  },
  {
    title: "Smart Traffic Prediction",
    subtitle: "Urban Mobility AI",
    description:
      "Real-time traffic congestion forecasting for urban mobility enhancement. Implemented deep learning models for accurate traffic pattern analysis and prediction.",
    tech: ["Python", "TensorFlow", "Machine Learning", "Real-time Data"],
    github: "https://github.com/",
    live: "#",
    accent: "accent",
  },
  {
    title: "Thyroid Disease Detection",
    subtitle: "Healthcare ML Diagnostic",
    description:
      "Developed a machine learning model for early detection of thyroid diseases using patient health data. Implemented various ML algorithms for accurate diagnosis prediction.",
    tech: ["Python", "Scikit-learn", "TensorFlow", "Data Analysis"],
    github: "https://github.com/",
    live: "#",
    accent: "primary",
  },
  {
    title: "IRCTC Web Clone",
    subtitle: "Full-Stack Railway Booking",
    description:
      "A fully responsive frontend replica of the IRCTC website, simulating real-time train search, booking features, and status tracking.",
    tech: ["HTML", "CSS", "JavaScript", "Bootstrap", "Responsive Design"],
    github: "https://github.com/",
    live: "#",
    accent: "accent",
  },
];

export const Projects = () => {
  return (
    <section id="projects" className="relative py-24 md:py-32">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
        >
          <div>
            <p className="text-sm font-mono text-primary mb-3 tracking-widest uppercase">03 — Projects</p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              Featured <span className="text-gradient">work</span>
            </h2>
          </div>
          <p className="text-muted-foreground max-w-md">
            A selection of projects where I solved real problems with code, AI, and a bit of creativity.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {projects.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative rounded-3xl bg-gradient-card border border-border overflow-hidden hover:border-primary/50 hover:-translate-y-2 transition-smooth shadow-card hover:shadow-elegant"
            >
              {/* Gradient sheen */}
              <div className={`absolute -top-32 -right-32 w-64 h-64 rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-smooth ${p.accent === "primary" ? "bg-primary" : "bg-accent"}`} />

              <div className="relative p-7 md:p-8">
                <div className="flex items-start justify-between mb-5">
                  <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/60 border border-border text-xs font-mono text-muted-foreground">
                    <span className={`w-1.5 h-1.5 rounded-full ${p.accent === "primary" ? "bg-primary" : "bg-accent"}`} />
                    Project 0{i + 1}
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:rotate-45 transition-smooth" />
                </div>

                <h3 className="text-2xl md:text-3xl font-bold mb-1.5 group-hover:text-gradient transition-smooth">
                  {p.title}
                </h3>
                <p className="text-sm text-primary mb-4 font-medium">{p.subtitle}</p>

                <p className="text-muted-foreground leading-relaxed mb-6 text-sm md:text-base">
                  {p.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-6">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 text-xs font-mono rounded-md bg-background/60 border border-border text-foreground/80"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  <Button asChild variant="outline-glow" size="sm">
                    <a href={p.github} target="_blank" rel="noopener noreferrer">
                      <Github className="w-4 h-4" /> Code
                    </a>
                  </Button>
                  <Button asChild variant="ghost" size="sm">
                    <a href={p.live} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-4 h-4" /> Live Demo
                    </a>
                  </Button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
