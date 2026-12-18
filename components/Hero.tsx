"use client";

import React from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, FileText, Github, Linkedin, Mail } from "lucide-react";
import { profileConfig } from "@/data/profile";

const NeuralNetwork = dynamic(() => import("@/components/NeuralNetwork"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[340px] items-center justify-center border border-border-grid bg-bg-secondary font-mono text-xs text-text-secondary sm:h-[420px]">
      INITIALIZING COMPUTATION GRAPH...
    </div>
  ),
});

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const fadeProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.45, ease: "easeOut" as const },
      };

  return (
    <section
      id="home"
      className="relative border-b border-border-grid tech-grid-bg"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Identity & Intro */}
          <motion.div {...fadeProps} className="lg:col-span-6">
            <div className="mb-5 inline-flex items-center gap-2.5 border border-border-grid bg-bg-secondary px-3 py-1.5 font-mono text-[11px] tracking-widest text-text-secondary uppercase">
              <span
                className="inline-block h-1.5 w-1.5 bg-accent"
                aria-hidden="true"
              />
              <span>{profileConfig.heroLabel}</span>
            </div>

            <h1 className="font-display text-4xl font-semibold tracking-tight text-text-primary sm:text-5xl lg:text-6xl">
              {profileConfig.name}
              <span className="text-accent">.</span>
            </h1>

            <p className="mt-4 font-display text-xl font-medium text-text-primary/90 sm:text-2xl">
              {profileConfig.primaryTagline}
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-text-secondary">
              {profileConfig.heroIntro}
            </p>

            <div className="mt-4 font-mono text-xs text-text-secondary">
              {profileConfig.degree} · {profileConfig.institute}
            </div>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 bg-accent px-5 py-3 font-mono text-xs font-medium tracking-wider text-bg-main uppercase transition-opacity hover:opacity-90"
              >
                <span>Explore My Projects</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <Link
                href={profileConfig.social.resumePath}
                className="inline-flex items-center gap-2 border border-border-grid bg-bg-secondary px-5 py-3 font-mono text-xs font-medium tracking-wider text-text-primary uppercase transition-colors hover:border-accent hover:text-accent"
              >
                <FileText className="h-4 w-4" />
                <span>Download Resume</span>
              </Link>
            </div>

            {/* Social Links */}
            <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-border-grid pt-6 font-mono text-xs text-text-secondary">
              <a
                href={profileConfig.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-accent"
              >
                <Github className="h-4 w-4" />
                <span>github.com/kaif-sayyad</span>
              </a>
              <a
                href={profileConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-accent"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${profileConfig.social.email}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-accent"
              >
                <Mail className="h-4 w-4" />
                <span>{profileConfig.social.email}</span>
              </a>
            </div>
          </motion.div>

          {/* Right column: Custom Interactive Neural Network */}
          <motion.div
            {...(prefersReducedMotion
              ? {}
              : {
                  initial: { opacity: 0 },
                  animate: { opacity: 1 },
                  transition: { duration: 0.55, delay: 0.1 },
                })}
            className="lg:col-span-6"
          >
            <NeuralNetwork />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
