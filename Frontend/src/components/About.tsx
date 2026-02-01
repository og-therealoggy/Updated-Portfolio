import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Code, Rocket, Users, Brain, Github } from "lucide-react";

const highlights = [
  {
    icon: Code,
    title: "Full Stack Development",
    description:
      "Building scalable, web applications with modern technologies.",
  },
  {
    icon: Rocket,
    title: "Clean Architecture",
    description: "Writing modular, scalable, and maintainable code",
  },
  {
    icon: Brain,
    title: "Problem Solver",
    description: "Strong DSA foundation with LeetCode practice",
  },
  {
    icon: Users,
    title: "Team Player",
    description: "Effective communication and collaboration skills",
  },
];

export const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="about" className="section-padding relative">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A passionate developer on a journey to create impactful digital
            experiences
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="space-y-6">
              <p className="text-lg text-muted-foreground leading-relaxed">
                I'm{" "}
                <span className="text-primary font-semibold">Gaurav Kumar</span>
                , a Computer Science undergraduate at Netaji Subhash Engineering
                College, Kolkata (2023–2027). Currently in my 3rd year, I'm
                deeply passionate about building scalable web applications and
                robust backend systems.
              </p>

              <p className="text-lg text-muted-foreground leading-relaxed">
                My expertise spans full-stack development and strong
                fundamentals in{" "}
                <span className="text-primary font-semibold">
                  Java, Python, C, OOPS, and Operating Systems
                </span>
                . I've built production-ready applications with secure
                authentication, RESTful APIs, and responsive, high-performance
                user interfaces.
              </p>

              <p className="text-lg text-muted-foreground leading-relaxed">
                Beyond application development, I work with{" "}
                <span className="text-primary font-semibold">
                  Redis, RabbitMQ, microservices architecture
                </span>
                , and DevOps workflows using Docker and GitHub Actions. I
                believe in continuous learning and enjoy solving complex
                algorithmic problems on LeetCode.
              </p>

              <div className="flex flex-wrap gap-4 pt-4">
                <a
                  href="https://leetcode.com/u/gaurav-kr-09/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline text-sm"
                >
                  🏆 LeetCode Profile
                </a>
                <a
                  href="https://github.com/gaurav-kr-09"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary text-sm"
                >
                  <Github /> View Github
                </a>
              </div>
            </div>
          </motion.div>

          {/* Highlights grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-2 gap-4"
          >
            {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                className="p-6 rounded-2xl card-hover gradient-border"
                whileHover={{ scale: 1.02 }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <item.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold font-heading mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
