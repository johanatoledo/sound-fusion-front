
const siteUrl = process.env.SITE_URL;

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "LOcalBusiness",
  name: "Sound Fusion Entertainment",
  description:
    "Professional sound, audio and lighting services for weddings, private parties, corporate events and special occasions.",

  ...(siteUrl && {
    url: siteUrl,
    image: `${siteUrl}/branding/soundfusion-og.webp`,
  }),

  knowsAbout: [
    "Professional Sound Systems",
    "Event Audio Production",
    "Professional Event Lighting",
    "Audiovisual Production",
    "Wedding Sound and Lighting",
    "Corporate Event Audio and Lighting",
  ],
};
