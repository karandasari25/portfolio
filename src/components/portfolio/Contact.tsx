import { motion } from "framer-motion";
import { useState } from "react";
import { Mail, MapPin, Phone, Github, Linkedin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

const socials = [
  { icon: Github, label: "GitHub", href: "https://github.com/" },
  { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com/" },
  { icon: Mail, label: "Email", href: "mailto:karandasari2527@gmail.com" },
];

const contactInfo = [
  { icon: Mail, label: "Email", value: "karandasari2527@gmail.com" },
  { icon: Phone, label: "Phone", value: "+91 89199 54835" },
  { icon: MapPin, label: "Location", value: "Vijayawada, India" },
];

export const Contact = () => {
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      toast.success("Message sent! I'll get back to you soon.");
      (e.target as HTMLFormElement).reset();
      setLoading(false);
    }, 800);
  };

  return (
    <section id="contact" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-hero opacity-50" />

      <div className="container relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-mono text-primary mb-3 tracking-widest uppercase">05 — Contact</p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Let's <span className="text-gradient">build together</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Have an opportunity, project idea, or just want to say hi? My inbox is always open.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-6 max-w-6xl mx-auto">
          {/* Info card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 p-7 rounded-3xl bg-gradient-card border border-border shadow-card flex flex-col"
          >
            <h3 className="text-xl font-semibold mb-2">Get in touch</h3>
            <p className="text-sm text-muted-foreground mb-8">
              I'm currently available for freelance work and full-time opportunities.
            </p>

            <div className="space-y-5 mb-8">
              {contactInfo.map((c) => (
                <div key={c.label} className="flex items-start gap-3 group">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0 group-hover:bg-primary/20 transition-smooth">
                    <c.icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-wider text-muted-foreground mb-0.5">{c.label}</p>
                    <p className="text-sm font-medium text-foreground break-all">{c.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-auto pt-6 border-t border-border">
              <p className="text-xs uppercase tracking-wider text-muted-foreground mb-3">Find me on</p>
              <div className="flex gap-2">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="w-11 h-11 rounded-xl bg-secondary/60 border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 hover:-translate-y-0.5 hover:shadow-glow transition-smooth"
                  >
                    <s.icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-3 p-7 md:p-8 rounded-3xl bg-gradient-card border border-border shadow-card space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-xs uppercase tracking-wider text-muted-foreground">Name</Label>
                <Input id="name" name="name" required placeholder="Your name" className="bg-background/60 border-border h-11" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="text-xs uppercase tracking-wider text-muted-foreground">Email</Label>
                <Input id="email" name="email" type="email" required placeholder="you@example.com" className="bg-background/60 border-border h-11" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="subject" className="text-xs uppercase tracking-wider text-muted-foreground">Subject</Label>
              <Input id="subject" name="subject" required placeholder="What's this about?" className="bg-background/60 border-border h-11" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="message" className="text-xs uppercase tracking-wider text-muted-foreground">Message</Label>
              <Textarea id="message" name="message" required rows={5} placeholder="Tell me about your project..." className="bg-background/60 border-border resize-none" />
            </div>
            <Button type="submit" variant="hero" size="lg" disabled={loading} className="w-full sm:w-auto">
              {loading ? "Sending..." : (<>Send Message <Send className="w-4 h-4" /></>)}
            </Button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};
