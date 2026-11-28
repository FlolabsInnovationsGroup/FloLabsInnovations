import { Metadata } from "next";
import { DEFAULT_OG_IMAGE, SITE_NAME } from "../lib/seo";
import Hero from "../components/Hero/Hero";
import FocusSection from "../components/FocusSection/FocusSection";
import AboutSection from "../components/AboutSection/AboutSection";
import Technologies from "../components/Technologies/Technologies";

const HOME_TITLE = `${SITE_NAME} | AI & Robotics Research and Development`;
const HOME_DESC =
  "FloLabs Innovations Group is an AI and robotics R&D collective building CAIPO, MoodChanger, AI travel and animal vocalization technologies.";

export const metadata: Metadata = {
  title: { absolute: HOME_TITLE },
  description: HOME_DESC,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_US",
    url: "/",
    title: HOME_TITLE,
    description: HOME_DESC,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESC,
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function HomePage() {
  return (
    <div className="bg-black text-white scroll-smooth">
      {/* Hero Section */}
      <Hero />

      {/* Focus Section */}
      <FocusSection />

      {/* About Us Section */}
      <AboutSection />

      {/* Technologies Section */}
      <Technologies />
    </div>
  );
}
