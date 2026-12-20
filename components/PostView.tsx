"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import Lightbox from "./Lightbox";
import PostLogo from "./PostLogo";
import AnnotatedContent from "./AnnotatedContent";
import type { Heading, PostMeta } from "../lib/posts";
import { formatDate, timelineHref } from "../lib/format";

type Post = { meta: PostMeta; headings: Heading[] };

export default function PostView({ post, children }: { post: Post; children: ReactNode }) {
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);
  const [lightboxAlt, setLightboxAlt] = useState<string | undefined>(undefined);
  const openImage = (src: string, alt?: string) => { setLightboxSrc(src); setLightboxAlt(alt); };
  return <>
    <header className={`article-heading ${post.meta.logo ? "article-heading-with-logo" : ""}`}>
      {post.meta.logo && <div className="article-logo"><PostLogo post={post.meta} /></div>}
      <div className="article-heading-copy">
        <p className="eyebrow">{post.meta.checkpoint ? "LIFE CHECKPOINT" : post.meta.archived ? "ARCHIVED NOTE" : "NOTEBOOK"}</p>
        <div className="entry-meta"><time dateTime={post.meta.date}>{formatDate(post.meta.date)}</time><span>·</span><span>{post.meta.readingMinutes} min read</span><span>·</span><span>Lit En</span></div>
        <h1>{post.meta.title}</h1>
        {post.meta.description && <p className="article-description">{post.meta.description}</p>}
        {!post.meta.checkpoint && post.meta.tags.length > 0 && <div className="tag-links">{post.meta.tags.map((tag) => post.meta.archived ? <span key={tag}>{tag}</span> : <Link key={tag} href={timelineHref(tag)}>{tag}</Link>)}</div>}
      </div>
    </header>
    {post.headings.length > 1 && <details className="contents"><summary>On this page</summary><ol>{post.headings.map((heading) => <li key={heading.id} className={heading.depth === 3 ? "subheading" : ""}><a href={`#${heading.id}`}>{heading.text}</a></li>)}</ol></details>}
    {post.meta.image && <button type="button" className="article-cover" onClick={() => openImage(post.meta.image!, post.meta.title)} aria-label="Enlarge cover image"><Image src={post.meta.image} alt={post.meta.title} width={960} height={540} priority /></button>}
    <AnnotatedContent>{children}</AnnotatedContent>
    <div className="article-end"><span>Thanks for reading.</span><Link href={post.meta.checkpoint ? "/about/#biography" : post.meta.archived ? "/archive/" : "/"}>{post.meta.checkpoint ? "More about me ↗" : post.meta.archived ? "More from the archive ↗" : "More from the notebook ↗"}</Link></div>
    <Lightbox src={lightboxSrc} alt={lightboxAlt} onClose={() => setLightboxSrc(null)} />
  </>;
}
