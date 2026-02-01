import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Calendar, Clock, Video, MessageSquare } from "lucide-react";

const bookingOptions = [
  {
    title: "Discovery Call",
    duration: "15 min",
    description:
      "Quick call to discuss your project requirements and see if we're a good fit.",
    icon: MessageSquare,
    popular: false,
  },
  {
    title: "Project Consultation",
    duration: "30 min",
    description:
      "In-depth discussion about your project, tech stack recommendations, and timeline.",
    icon: Video,
    popular: true,
  },
  {
    title: "Technical Review",
    duration: "45 min",
    description:
      "Detailed technical review of your existing project or architecture planning.",
    icon: Clock,
    popular: false,
  },
];

export const BookingSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const handleBooking = () => {
    // Replace with your actual Calendly or Cal.com link
    window.open(`https://calendly.com/gauravkrthakur09/30min`, "_blank");
  };

  return (
    <section className="section-padding relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-150 bg-primary/5 rounded-full blur-3xl" />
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
            Book a <span className="gradient-text">Meeting</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Need a website or web application? Let's discuss your project and
            bring your ideas to life!
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {bookingOptions.map((option, index) => (
            <motion.div
              key={option.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative p-6 rounded-2xl bg-card card-hover ${
                option.popular ? "gradient-border" : ""
              }`}
            >
              {option.popular && (
                <div
                  className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-medium text-primary-foreground"
                  style={{ background: "var(--gradient-primary)" }}
                >
                  Popular
                </div>
              )}

              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <option.icon className="h-6 w-6 text-primary" />
              </div>

              <h3 className="text-xl font-bold font-heading mb-1">
                {option.title}
              </h3>
              <p className="text-primary font-medium mb-3 flex items-center gap-2">
                <Clock className="h-4 w-4" />
                {option.duration}
              </p>
              <p className="text-muted-foreground text-sm mb-6">
                {option.description}
              </p>

              <motion.button
                onClick={() => handleBooking()}
                className={`w-full py-3 rounded-lg font-medium transition-all ${
                  option.popular
                    ? "btn-primary"
                    : "bg-secondary hover:bg-primary hover:text-primary-foreground"
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Calendar className="inline h-4 w-4 mr-2" />
                Book Now
              </motion.button>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center text-muted-foreground mt-8"
        >
          Can't find a suitable time?{" "}
          <a
            href="mailto:gauravkrthakur09@gmail.com"
            className="text-primary hover:underline"
          >
            Send me an email
          </a>
        </motion.p>
      </div>
    </section>
  );
};
