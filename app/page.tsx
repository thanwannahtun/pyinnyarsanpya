// app/page.tsx
"use client";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import CurriculumSection from "@/components/CurriculumSection";
import HeadOfSchoolSection from "@/components/HeadOfSchoolSection";
import GallerySection from "@/components/GallerySection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ActivitiesSection from "@/components/ActivitiesSection";
import EnrollSection from "@/components/EnrollSection";
import FaqSection from "@/components/FaqSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <CurriculumSection />
        <HeadOfSchoolSection />
        <GallerySection />
        <TestimonialsSection />
        <ActivitiesSection />
        <EnrollSection />
        <FaqSection />
      </main>
      <Footer />
    </>
  );
}