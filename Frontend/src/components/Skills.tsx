import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { skillsAPI } from "@/services/api";
import { LoadingSkeleton } from "./LoadingStates";

interface ISkill {
  _id?: string;
  title: string;
  skills: string[];
  color: string;
  icon?: string;
}

export const Skills = () => {
  const [skillCategories, setSkillCategories] = useState<ISkill[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  useEffect(() => {
    const fetchSkills = async () => {
      try {
        setLoading(true);
        const response = await skillsAPI.getAll();
        if (response.data && response.data.length > 0) {
          setSkillCategories(response.data);
          setError(null);
        } else {
          setError("No skills data available");
        }
      } catch (error) {
        console.error("Failed to fetch skills:", error);
        setError("Failed to load skills. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchSkills();
  }, []);

  if (loading) {
    return (
      <section
        id="skills"
        className="section-padding bg-secondary/30 relative overflow-hidden"
      >
        <div className="container-custom relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading mb-4">
              Technical <span className="gradient-text">Skills</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Technologies and tools I work with to bring ideas to life
            </p>
          </div>
          <LoadingSkeleton count={6} type="card" />
        </div>
      </section>
    );
  }

  if (error || skillCategories.length === 0) {
    return (
      <section
        id="skills"
        className="section-padding bg-secondary/30 relative overflow-hidden"
      >
        <div className="container-custom relative z-10">
          <div className="text-center py-20">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading mb-4">
              Technical <span className="gradient-text">Skills</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
              {error || "No skills data available"}
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="skills"
      className="section-padding bg-secondary/30 relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="container-custom relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading mb-4">
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Technologies and tools I work with to bring ideas to life
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
              className="p-6 rounded-2xl bg-card card-hover"
            >
              <div
                className={`inline-block px-4 py-1.5 rounded-full bg-linear-to-r ${category.color} text-foreground text-sm font-medium mb-4`}
              >
                {category.title}
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{
                      duration: 0.3,
                      delay: categoryIndex * 0.1 + skillIndex * 0.05,
                    }}
                    className="skill-tag"
                    whileHover={{ scale: 1.05 }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* DSA & Problem Solving */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-12 p-8 rounded-2xl gradient-border bg-card text-center"
        >
          <h3 className="text-2xl font-bold font-heading mb-4">
            🧠 Problem Solving & DSA
          </h3>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-6">
            Strong foundation in Data Structures & Algorithms including arrays,
            stacks, queues, trees, graphs. Familiar with brute force, greedy,
            and dynamic programming techniques.
          </p>
          <a
            href="https://leetcode.com/u/gaurav-kr-09/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            View LeetCode Profile
          </a>
        </motion.div>
      </div>
    </section>
  );
};
