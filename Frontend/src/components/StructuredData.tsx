import { Helmet } from "react-helmet-async";

export const StructuredData = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Gaurav Kumar",
    url: "https://gauravkumar.online",
    image: "https://gauravkumar.online/og-image.png",
    description:
      "Computer Science undergraduate and full-stack developer with hands-on experience in building scalable web applications and backend systems. Skilled in modern web technologies, databases, and microservices, with a strong focus on clean code, performance, and solving real-world engineering problems.",
    jobTitle: "Full Stack Developer",
    worksFor: {
      "@type": "Organization",
      name: "Freelance",
    },
    sameAs: [
      "https://github.com/gaurav-kr-09",
      "https://linkedin.com/in/gauravkr09",
      "https://leetcode.com/u/gaurav-kr-09/",
    ],
    knowsAbout: [
      "JavaScript",
      "TypeScript",
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "PostgreSQL",
      "Redis",
      "Docker",
      "AWS",
      "MERN Stack",
    ],
    email: "gauravkrthakur09@gmail.com",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kolkata",
      addressCountry: "India",
    },
  };

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>
    </Helmet>
  );
};

export default StructuredData;
