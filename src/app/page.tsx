"use client";

import { MotionConfig } from "framer-motion";
import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { Projects } from "@/components/projects";
import { About, Certifications, Contact, Engineering, Experience, Footer, Skills } from "@/components/sections";

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <Nav />
      <main>
        <Hero />
        <Projects />
        <Experience />
        <Engineering />
        <Skills />
        <Certifications />
        <About />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}
