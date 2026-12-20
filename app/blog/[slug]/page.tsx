import { notFound } from "next/navigation";
import Link from "next/link";
import { getBadges } from "../../../lib/badges";
import { getAllPostSlugs, getPostBySlug } from "../../../lib/posts";
import PostView from "../../../components/PostView";
import PostBody from "../../../components/blog/PostBody";
import PostBackLink from "../../../components/PostBackLink";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return getAllPostSlugs().map((slug) => ({ slug })); }
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  if (!getAllPostSlugs().includes(slug)) notFound();
  const { meta } = getPostBySlug(slug);
  return { title: meta.title, description: meta.description, ...(meta.archived ? { robots: { index: false, follow: true } } : {}), alternates: { canonical: `/blog/${slug}/` }, openGraph: { title: meta.title, description: meta.description, type: "article", publishedTime: meta.date, authors: ["Lit En"] } };
}
export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  if (!getAllPostSlugs().includes(slug)) notFound();
  const post = getPostBySlug(slug);
  const badge = post.meta.checkpoint ? getBadges([post.meta]).find((item) => item.checkpoints.includes(slug)) : undefined;
  return <main id="main-content" className="page article-page">
    {post.meta.checkpoint ? <Link className="back-link" href="/about/#biography">
      ← Back to About
    </Link> : <PostBackLink slug={slug} fallback={post.meta.archived ? "/archive/" : "/#posts"} />}
    {post.meta.archived && <aside className="archive-notice"><span>This note is from an earlier chapter.</span><Link href="/archive/">Browse the archive ↗</Link></aside>}
    <PostView post={{ meta: { ...post.meta, logo: post.meta.logo ?? badge?.image }, headings: post.headings }}><PostBody blocks={post.blocks} /></PostView>
  </main>;
}
