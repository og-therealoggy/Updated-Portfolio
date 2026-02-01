import { Helmet } from "react-helmet-async";

interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
  type?: string;
  author?: string;
}

export const SEO = ({
  title = "Gaurav Kumar | Full Stack Developer",
  description = "Full Stack Developer specializing in MERN stack, building scalable web applications with React, Node.js, MongoDB, and modern technologies. Available for freelance projects.",
  image = "https://gauravkumar.online/og-image.png",
  url = "https://gauravkumar.online/",
  type = "website",
  author = "Gaurav Kumar",
}: SEOProps) => {
  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <meta charSet="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta name="description" content={description} />
      <meta name="author" content={author} />
      <meta
        name="keywords"
        content="Gaurav Kumar, Full Stack Developer, MERN Stack, React Developer, Node.js, MongoDB, Web Developer, Portfolio, JavaScript, TypeScript, MERN, Web Development"
      />

      {/* Open Graph Tags */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:site_name" content="Gaurav Kumar" />

      {/* Twitter Card Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={url} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {/* Additional SEO Tags */}
      <meta
        name="robots"
        content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
      />
      <meta name="language" content="English" />
      <meta name="revisit-after" content="7 days" />
      <meta name="theme-color" content="#ad4f2d" />

      {/* Canonical URL */}
      <link rel="canonical" href={url} />

      {/* Favicon */}
      <link rel="icon" href="/favicon.ico" />
      <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      <link rel="manifest" href="/manifest.json" />

      {/* Title */}
      <title>{title}</title>
    </Helmet>
  );
};

export default SEO;
