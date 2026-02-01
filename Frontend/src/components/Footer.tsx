import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Heart, ArrowUp } from "lucide-react";

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Github, href: "https://github.com/gaurav-kr-09", label: "GitHub" },
    {
      icon: Linkedin,
      href: "https://linkedin.com/in/gauravkr09",
      label: "LinkedIn",
    },
    { icon: Mail, href: "mailto:gauravkrthakur09@gmail.com", label: "Email" },
  ];

  const footerLinks = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <footer className="relative bg-card border-t border-border">
      {/* Back to top button */}
      <motion.button
        onClick={scrollToTop}
        className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
        whileHover={{ y: -3 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Back to top"
      >
        <ArrowUp className="h-5 w-5" />
      </motion.button>

      <div className="container-custom py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Logo & tagline */}
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold font-heading gradient-text mb-2">
              Gaurav Kumar
            </h3>
            <p className="text-muted-foreground text-sm mb-3">
              Full Stack Developer crafting digital experiences
            </p>
            <div className="flex flex-wrap gap-2 justify-center md:justify-start">
              <span className="px-2 py-1 text-xs rounded-md bg-primary/10 text-primary">
                MongoDB
              </span>
              <span className="px-2 py-1 text-xs rounded-md bg-primary/10 text-primary">
                Express
              </span>
              <span className="px-2 py-1 text-xs rounded-md bg-primary/10 text-primary">
                React
              </span>
              <span className="px-2 py-1 text-xs rounded-md bg-primary/10 text-primary">
                Node.js
              </span>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex flex-wrap justify-center gap-4 content-start">
            {footerLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-muted-foreground hover:text-primary transition-colors text-sm font-medium hover:underline underline-offset-4"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Social links */}
          <div className="space-y-3">
            <p className="text-sm font-medium text-center md:text-right mb-3">
              Connect with me
            </p>
            <div className="flex justify-center md:justify-end gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-secondary hover:bg-primary hover:text-primary-foreground transition-all shadow-sm hover:shadow-md"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="my-8 h-px bg-linear-to-r from-transparent via-border to-transparent" />

        {/* Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© {currentYear} Gaurav Kumar. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Crafted with{" "}
            <Heart className="h-4 w-4 text-destructive fill-destructive animate-pulse" />{" "}
            using the{" "}
            <span className="font-semibold text-foreground">MERN Stack</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
