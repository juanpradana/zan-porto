"use client";

import { useState } from "react";

export interface ContactProps {
  email: string;
  github: string;
  linkedin: string;
  labels: {
    heading: string;
    email: string;
    copied: string;
    github: string;
    linkedin: string;
    open: string;
  };
}

/** 07 — Kontak: salin email, tautan GitHub & LinkedIn. */
export function Contact({ email, github, linkedin, labels }: ContactProps) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* tanpa akses clipboard — biarkan */
    }
  }

  return (
    <section className="contact" aria-labelledby="contact-h">
      <h2 className="contact__h mono-label" id="contact-h">{labels.heading}</h2>
      <div className="contact__row">
        <button type="button" className="copybtn" onClick={copy} aria-live="polite">
          <span className="copybtn__mail mono">{email}</span>
          <span className="copybtn__state">{copied ? labels.copied : labels.email}</span>
        </button>
      </div>
      <div className="contact__row">
        <a className="extlink" href={github} target="_blank" rel="noreferrer">
          {labels.github}
          <span className="mono-label" aria-hidden="true">↗</span>
        </a>
        <a className="extlink" href={linkedin} target="_blank" rel="noreferrer">
          {labels.linkedin}
          <span className="mono-label" aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}
