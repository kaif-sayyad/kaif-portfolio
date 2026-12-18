"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import { profileConfig } from "@/data/profile";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileConfig.social.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored cleanly
    }
  };

  return (
    <section id="contact" className="border-b border-border-grid bg-bg-secondary">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeader
          index="06"
          label="CONNECT & COLLABORATE"
          title="Contact"
          description={profileConfig.contactMessage}
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Primary Email & Resume Card */}
          <div className="border border-border-grid bg-bg-main p-6 lg:col-span-7">
            <div className="font-mono text-xs tracking-wider text-accent uppercase">
              DIRECT CHANNELS
            </div>
            <h3 className="mt-2 font-display text-2xl font-semibold text-text-primary">
              Open to AI/ML Internships & Technical Collaborations
            </h3>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-text-secondary">
              Feel free to reach out regarding AI/ML engineering internships, research collaborations, or technical discussions around machine learning, deep learning, and agentic systems.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${profileConfig.social.email}`}
                className="inline-flex items-center gap-2 bg-accent px-5 py-3 font-mono text-xs font-medium tracking-wider text-bg-main uppercase transition-opacity hover:opacity-90"
              >
                <Mail className="h-4 w-4" />
                <span>Send Email</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 border border-border-grid bg-bg-secondary px-4 py-3 font-mono text-xs text-text-primary transition-colors hover:border-accent hover:text-accent"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-accent" />
                    <span>Copied Email</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>{profileConfig.social.email}</span>
                  </>
                )}
              </button>

              <Link
                href={profileConfig.social.resumePath}
                className="inline-flex items-center gap-2 border border-border-grid bg-bg-secondary px-4 py-3 font-mono text-xs text-text-primary uppercase transition-colors hover:border-accent hover:text-accent"
              >
                <FileText className="h-4 w-4" />
                <span>Resume</span>
              </Link>
            </div>
          </div>

          {/* Verified Links */}
          <div className="border border-border-grid bg-bg-main lg:col-span-5">
            <div className="divide-y divide-border-grid">
              <a
                href={profileConfig.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-5 transition-colors hover:bg-bg-surface"
              >
                <div className="flex items-center gap-3">
                  <Github className="h-4 w-4 text-accent" />
                  <div>
                    <div className="font-mono text-xs text-text-secondary uppercase">
                      GitHub
                    </div>
                    <div className="text-sm font-medium text-text-primary">
                      github.com/kaif-sayyad
                    </div>
                  </div>
                </div>
                <span className="font-mono text-xs text-text-secondary">→</span>
              </a>

              <a
                href={profileConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-5 transition-colors hover:bg-bg-surface"
              >
                <div className="flex items-center gap-3">
                  <Linkedin className="h-4 w-4 text-accent" />
                  <div>
                    <div className="font-mono text-xs text-text-secondary uppercase">
                      LinkedIn
                    </div>
                    <div className="text-sm font-medium text-text-primary">
                      in/kaif-sayyad-a52391323
                    </div>
                  </div>
                </div>
                <span className="font-mono text-xs text-text-secondary">→</span>
              </a>

              <div className="flex items-center gap-3 p-5">
                <MapPin className="h-4 w-4 text-accent" />
                <div>
                  <div className="font-mono text-xs text-text-secondary uppercase">
                    Location
                  </div>
                  <div className="text-sm font-medium text-text-primary">
                    {profileConfig.location}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
