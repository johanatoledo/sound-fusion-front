import "./globals.css";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata = {
  title: {
    default: "Sound Fusion | Professional Sound & Event Lighting",
    template: "%s | Sound Fusion",
  },

  description:
    "Professional sound, lighting and entertainment services for weddings, private parties and corporate events.",

   robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
   },  
   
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

  twitter: {
    card: "summary_large_image",
    title: "Sound Fusion Entertainment | Sound, Audio & Lighting",
    description:
      "Professional sound, audio and lighting solutions for weddings, parties and corporate events.",
    images: ["/branding/soundfusion-og.webp"],
  },
  };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />

        {children}

        <Footer />
      </body>
    </html>
  );
}