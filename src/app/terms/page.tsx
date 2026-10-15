import type { Metadata } from "next";

import Footer from "@/components/footer";
import Nav from "@/components/nav";
import PageHeader from "@/components/page-header";
import { terms } from "@/content/terms";

import styles from "./terms.module.css";

export const metadata: Metadata = {
  title: "Terms of Use · Tesseract",
  description: "The terms that apply to the Tesseract apps, sandbox image and website.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <Nav />
      <main>
        <PageHeader eyebrow="Legal" title={terms.title} lead={terms.lead} meta={`Last updated ${terms.updated}`} />
        <div className={`container ${styles.layout}`}>
          <nav className={styles.toc} aria-label="On this page">
            <span className={styles.tocTitle}>On this page</span>
            <ol>
              {terms.sections.map((section) => (
                <li key={section.id}>
                  <a href={`#${section.id}`}>{section.title}</a>
                </li>
              ))}
            </ol>
          </nav>
          <article className={styles.body}>
            {terms.sections.map((section, i) => (
              <section key={section.id} id={section.id} className={styles.section}>
                <h2>
                  <span className={styles.index}>{String(i + 1).padStart(2, "0")}</span>
                  {section.title}
                </h2>
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {section.id === "contact" ? (
                  <a href="/support" className={styles.link}>
                    Go to support
                  </a>
                ) : null}
              </section>
            ))}
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}
