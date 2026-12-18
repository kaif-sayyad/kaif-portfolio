import React from "react";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Achievements from "@/components/Achievements";
import CurrentlyLearning from "@/components/CurrentlyLearning";
import Contact from "@/components/Contact";
import { getGitHubActivity } from "@/lib/github";
import { getLeetCodeStats } from "@/lib/leetcode";

export const revalidate = 3600;

export default async function HomePage() {
  const [githubData, leetcodeStats] = await Promise.all([
    getGitHubActivity(),
    getLeetCodeStats(),
  ]);

  return (
    <>
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Achievements githubData={githubData} leetcodeStats={leetcodeStats} />
      <CurrentlyLearning />
      <Contact />
    </>
  );
}
