import type { Metadata } from "next";
import Link from "next/link";
import { getArchivedPostsMeta } from "../../lib/posts";
import { formatDate } from "../../lib/format";
import styles from "./archive.module.css";

export const metadata: Metadata = {
  title: "Archive",
  description: "Earlier notes and experiments, kept here as the notebook begins a new chapter.",
  robots: { index: false, follow: true },
};

export default function ArchivePage() {
  const posts = getArchivedPostsMeta();
  const years = [...new Set(posts.map((post) => post.date.slice(0, 4)))];

  return <main id="main-content" className="page narrow-page">
    <Link href="/" className="back-link">← Back to the notebook</Link>
    <header className="page-heading">
      <p className="eyebrow"><span className="chinese-label" lang="zh-Hans">旧页</span> FROM THE NOTEBOOK</p>
      <h1>Earlier pages<span className="accent">.</span></h1>
      <p>Notes and experiments from an earlier chapter. Kept here, while a fresh page takes shape.</p>
    </header>
    <div className={styles.archive}>
      {years.map((year) => <section className={styles.year} key={year} aria-labelledby={`archive-${year}`}>
        <h2 id={`archive-${year}`}>{year}</h2>
        <div>{posts.filter((post) => post.date.startsWith(year)).map((post) => <article className={styles.entry} key={post.slug}>
          <p className="entry-meta"><time dateTime={post.date}>{formatDate(post.date, true)}</time><span>·</span><span>{post.readingMinutes} min read</span></p>
          <h3><Link href={`/blog/${post.slug}/`}>{post.title}<span aria-hidden="true"> ↗</span></Link></h3>
          <p>{post.description}</p>
        </article>)}</div>
      </section>)}
      {!posts.length && <p className="empty-state">No archived notes yet.</p>}
    </div>
  </main>;
}
