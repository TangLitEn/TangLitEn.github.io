import { CONTACT } from "../data/contact";
import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
  return <footer className="site-footer">
    <div><span>© {new Date().getFullYear()} Lit En</span><span className="footer-note"><span lang="zh-Hans">学而不止</span> · Always learning.</span><Link href="/drafts/" className={styles.draftLink} aria-label="Discover draft posts" title="Draft notebook"><span aria-hidden="true">✎</span></Link></div>
    <div><Link href="/archive/">Archive</Link><a href={`mailto:${CONTACT.email}`}>Email ↗</a>{CONTACT.links.map((link) => <a key={link.label} href={link.href} target="_blank" rel="noreferrer noopener">{link.label} ↗</a>)}</div>
  </footer>;
}
