"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import type { Profile } from "@/types/profile";
import styles from "./page.module.css";

// react-pdf must be loaded client-side only — bundle all pdf JSX together
const PDFSection = dynamic(
  () => import("@/components/PDFSection").then((m) => m.PDFSection),
  { ssr: false }
);

export default function Home() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [profile, setProfile] = useState<Profile | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setProfile(null);
    setLoading(true);
    try {
      const res = await fetch("/api/profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ linkedinUrl: url }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "An error occurred");
      } else {
        setProfile(data);
      }
    } catch {
      setError("Network error — please try again");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className={styles.main}>
      <div className={styles.card}>
        <h1 className={styles.title}>LinkedIn → Resume</h1>
        <p className={styles.subtitle}>
          Paste a LinkedIn profile URL to generate a PDF resume.
        </p>

        <form onSubmit={handleSubmit} className={styles.form}>
          <input
            className={styles.input}
            type="url"
            placeholder="https://www.linkedin.com/in/username"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            required
            disabled={loading}
          />
          <button className={styles.button} type="submit" disabled={loading}>
            {loading ? "Generating…" : "Generate Resume"}
          </button>
        </form>

        {error && <p className={styles.error}>{error}</p>}
      </div>

      {profile && (
        <div className={styles.resultCard}>
          <div className={styles.resultHeader}>
            <div>
              <h2 className={styles.resultName}>{profile.fullName}</h2>
              <p className={styles.resultHeadline}>{profile.headline}</p>
            </div>
          </div>

          <PDFSection
            profile={profile}
            downloadClass={styles.downloadButton}
            viewerClass={styles.viewerWrapper}
          />
        </div>
      )}
    </main>
  );
}
