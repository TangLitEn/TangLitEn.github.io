import Link from "next/link";
import PostIndex from "../components/PostIndex";
import MailingList from "../components/MailingList";
import PageIntro from "../components/PageIntro";
import { getNotebookPostsMeta } from "../lib/posts";
import styles from "./home.module.css";

export default function HomePage() {
  const posts = getNotebookPostsMeta();
  return <main id="main-content" className={`page ${styles.home}`}>
    <PageIntro>
        <p className="eyebrow"><span className="chinese-label" lang="zh-Hans">随记</span>A PERSONAL NOTEBOOK</p>
        <h1>Learning, building,<br />figuring things out<span className="accent">.</span></h1>
        <p>Hi, I’m Lit En. An engineer who likes to analyse problems and design solutions. A small corner for what I learn, what I make, and the questions along the way.</p>
        <Link href="/about/" className={styles.aboutLink}>A little about me <span aria-hidden="true">↗</span></Link>
    </PageIntro>
    <div className={styles.notebook}>
      <div className={styles.notes}>
        {posts.length ? <PostIndex posts={posts} /> : <section id="posts" aria-labelledby="notes-heading">
          <div className={styles.sectionHeading}>
            <h2 id="notes-heading"><span lang="zh-Hans">笔记</span> Notes</h2>
            <span>A new chapter</span>
          </div>
          <div className={styles.freshPage}>
            <span className={styles.chapterMark} lang="zh-Hans" aria-hidden="true">新章</span>
            <h3>A fresh page.</h3>
            <p>Making room for new questions, experiments, and things worth sharing. The next note is still taking shape.</p>
            <span className={styles.smallRule} aria-hidden="true" />
            <p className={styles.endnote}>A little space for what comes next.</p>
          </div>
        </section>}
      </div>
      <aside className={styles.margin} aria-label="Letters from the notebook">
        <p className={styles.marginLabel}><span lang="zh-Hans">尺素</span> / LETTERS</p>
        <MailingList compact />
      </aside>
    </div>
  </main>;
}
