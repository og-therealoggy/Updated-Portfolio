import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  GraduationCap,
  Briefcase,
  Award,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { experiencesAPI, certificationsAPI } from "@/services/api";
import { LoadingSkeleton } from "./LoadingStates";

interface IExperience {
  _id?: string;
  type: "education" | "experience";
  title: string;
  organization: string;
  period: string;
  description: string;
  icon: string;
}

interface ICertification {
  _id?: string;
  title: string;
  issuer: string;
  link: string;
  obtainedDate?: string;
}

const INITIAL_CERT_DISPLAY = 3;

interface CertificationsSectionProps {
  certifications: ICertification[];
  inView: boolean;
  loading: boolean;
}

const CertificationsSection = ({
  certifications,
  inView,
  loading,
}: CertificationsSectionProps) => {
  const [showAll, setShowAll] = useState(false);
  const displayedCerts = showAll
    ? certifications
    : certifications.slice(0, INITIAL_CERT_DISPLAY);
  const hasMoreCerts = certifications.length > INITIAL_CERT_DISPLAY;

  if (loading) {
    return (
      <div>
        <h3 className="text-2xl font-bold font-heading mb-6 flex items-center gap-3">
          <Award className="h-6 w-6 text-primary" />
          Certifications
        </h3>
        <LoadingSkeleton count={3} type="list" />
      </div>
    );
  }

  if (certifications.length === 0) {
    return (
      <div>
        <h3 className="text-2xl font-bold font-heading mb-6 flex items-center gap-3">
          <Award className="h-6 w-6 text-primary" />
          Certifications
        </h3>
        <p className="text-muted-foreground">No certifications available</p>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.3 }}
    >
      <h3 className="text-2xl font-bold font-heading mb-6 flex items-center gap-3">
        <Award className="h-6 w-6 text-primary" />
        Certifications
        {certifications.length > INITIAL_CERT_DISPLAY && (
          <span className="text-sm font-normal text-muted-foreground">
            ({certifications.length} total)
          </span>
        )}
      </h3>

      <div className="space-y-4">
        <AnimatePresence mode="popLayout">
          {displayedCerts.map((cert, index) => (
            <motion.a
              key={cert._id || cert.title}
              href={cert.link}
              target="_blank"
              rel="noopener noreferrer"
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="block p-5 rounded-2xl bg-card card-hover group"
              whileHover={{ x: 5 }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-semibold group-hover:text-primary transition-colors">
                    {cert.title}
                  </h4>
                  <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                </div>
                <motion.span className="text-primary" whileHover={{ x: 5 }}>
                  →
                </motion.span>
              </div>
            </motion.a>
          ))}
        </AnimatePresence>
      </div>

      {/* View More/Less Button */}
      {hasMoreCerts && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => {
            setShowAll(!showAll);
            if (showAll) {
              // Scroll to experience section when showing less
              document.getElementById("experience")?.scrollIntoView({
                behavior: "smooth",
                block: "start",
              });
            }
          }}
          className="mt-4 w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-secondary/50 hover:bg-secondary transition-all text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          {showAll ? (
            <>
              Show Less <ChevronUp className="h-4 w-4" />
            </>
          ) : (
            <>
              View All {certifications.length} Certifications{" "}
              <ChevronDown className="h-4 w-4" />
            </>
          )}
        </motion.button>
      )}

      {/* Soft skills */}
      <div className="mt-8 p-6 rounded-2xl bg-card">
        <h4 className="font-bold font-heading mb-4">Soft Skills</h4>
        <div className="flex flex-wrap gap-3">
          {[
            "Analytical Thinking",
            "Problem Solving",
            "Clear Communication",
            "Team Collaboration",
            "Self-Motivated",
            "Adaptability",
          ].map((skill) => (
            <span
              key={skill}
              className="px-4 py-2 text-sm rounded-full bg-secondary text-muted-foreground"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Interests */}
      <div className="mt-4 p-6 rounded-2xl gradient-border bg-card">
        <h4 className="font-bold font-heading mb-3">Interests</h4>
        <p className="text-muted-foreground">
          ♟️ Chess enthusiast | 💬 Constructive debates | 🚀 Exploring new
          technologies
        </p>
      </div>
    </motion.div>
  );
};

export const Experience = () => {
  const [experiences, setExperiences] = useState<IExperience[]>([]);
  const [certifications, setCertifications] = useState<ICertification[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [expResponse, certResponse] = await Promise.all([
          experiencesAPI.getAll(),
          certificationsAPI.getAll(),
        ]);

        if (expResponse.data && expResponse.data.length > 0) {
          setExperiences(expResponse.data);
        }
        if (certResponse.data && certResponse.data.length > 0) {
          setCertifications(certResponse.data);
        }

        if (
          (!expResponse.data || expResponse.data.length === 0) &&
          (!certResponse.data || certResponse.data.length === 0)
        ) {
          setError("No experience or certification data available");
        }
      } catch (error) {
        console.error("Failed to fetch experience data:", error);
        setError("Failed to load experience data. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <section
        id="experience"
        className="section-padding bg-secondary/30 relative overflow-hidden"
      >
        <div className="container-custom relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading mb-4">
              Experience & <span className="gradient-text">Education</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              My journey in software development and academic achievements
            </p>
          </div>
          <div className="grid lg:grid-cols-2 gap-12">
            <LoadingSkeleton count={3} type="list" />
            <LoadingSkeleton count={3} type="list" />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="experience"
      className="section-padding bg-secondary/30 relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl" />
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
            Experience & <span className="gradient-text">Education</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            My journey in software development and academic achievements
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Timeline */}
          <div className="relative">
            {/* Timeline line */}
            {experiences.length > 0 && (
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border" />
            )}

            {experiences.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">
                  {error || "No experience data available"}
                </p>
              </div>
            ) : (
              <div className="space-y-8">
                {experiences.map((exp, index) => (
                  <motion.div
                    key={exp._id || exp.title}
                    initial={{ opacity: 0, x: -30 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="relative pl-20"
                  >
                    {/* Icon */}
                    <div className="absolute left-4 -translate-x-1/2 w-10 h-10 rounded-full bg-primary flex items-center justify-center shadow-lg">
                      {exp.type === "education" ? (
                        <GraduationCap className="h-5 w-5 text-primary-foreground" />
                      ) : (
                        <Briefcase className="h-5 w-5 text-primary-foreground" />
                      )}
                    </div>

                    <div className="p-6 rounded-2xl bg-card card-hover">
                      <span className="inline-block px-3 py-1 text-xs font-medium rounded-full bg-primary/10 text-primary mb-3">
                        {exp.period}
                      </span>
                      <h3 className="text-xl font-bold font-heading mb-1">
                        {exp.title}
                      </h3>
                      <p className="text-primary mb-3">{exp.organization}</p>
                      <p className="text-muted-foreground text-sm">
                        {exp.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>

          {/* Certifications */}
          <CertificationsSection
            certifications={certifications}
            inView={inView}
            loading={loading}
          />
        </div>
      </div>
    </section>
  );
};
