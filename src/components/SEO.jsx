import { Helmet } from "react-helmet-async";

function SEO({
  title,
  description,
  keywords,
}) {
  const siteName =
    "Delta Enterprises & Solar Power Solution";

  return (
    <Helmet>

      {/* Page Title */}
      <title>
        {title
          ? `${title} | ${siteName}`
          : siteName}
      </title>

      {/* Meta Description */}
      <meta
        name="description"
        content={description}
      />

      {/* Keywords */}
      <meta
        name="keywords"
        content={keywords}
      />

      {/* Author */}
      <meta
        name="author"
        content={siteName}
      />

      {/* Search Engine */}
      <meta
        name="robots"
        content="index, follow"
      />

      {/* Open Graph */}
      <meta
        property="og:title"
        content={
          title
            ? `${title} | ${siteName}`
            : siteName
        }
      />

      <meta
        property="og:description"
        content={description}
      />

      <meta
        property="og:type"
        content="website"
      />

      {/* Twitter */}
      <meta
        name="twitter:card"
        content="summary_large_image"
      />

      <meta
        name="twitter:title"
        content={
          title
            ? `${title} | ${siteName}`
            : siteName
        }
      />

      <meta
        name="twitter:description"
        content={description}
      />

    </Helmet>
  );
}

export default SEO;