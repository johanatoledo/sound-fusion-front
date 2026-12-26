
import HeroSection from "../components/home/HeroSection";
import ServicesSection from "../components/home/ServicesSection";
import AboutSection from "../components/home/AboutSection";
import GallerySection from "../components/home/GallerySection";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import Testimonials from "../components/home/Testimonials";
import ContactSection from "../components/home/ContactSection";
import { organizationJsonLd } from "./_data/organizationJsonLd";

export const metadata = {
  title: "Sound Fusion Entertainment | Professional Sound, Audio & Lighting",
  description:
    "Professional sound, audio and lighting services for weddings, private parties, corporate events and special occasions. Sound Fusion Entertainment brings your events to life with exceptional audiovisual experiences.",

  alternates: {
    canonical: "/",
  },

  keywords: [
    "professional sound services",
    "event audio services",
    "professional lighting services",
    "event lighting",
    "sound system rental",
    "audio visual production",
    "wedding sound and lighting",
    "corporate event production",
    "event entertainment services",
    "Sound Fusion Entertainment",
  ],

  openGraph: {
    title: "Sound Fusion Entertainment | Sound, Audio & Lighting",
    description:
      "Professional sound, audio and lighting solutions for unforgettable events. Experience exceptional sound quality and spectacular lighting with Sound Fusion Entertainment.",
    url: "/",
    siteName: "Sound Fusion Entertainment",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/branding/soundfusion-og.webp",
        width: 1200,
        height: 630,
        alt: "Sound Fusion Entertainment - Professional Sound, Audio and Lighting Services",
      },
    ],
  },


};

export default function HomePage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <HeroSection />

      <AboutSection />

      <ServicesSection />

      <GallerySection />

      <WhyChooseUs />

      

      <ContactSection />
    </main>
  );
}
