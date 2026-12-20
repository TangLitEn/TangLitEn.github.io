"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { getPostReturnHref } from "../lib/post-navigation";

export default function PostBackLink({ slug, fallback = "/#posts" }: { slug: string; fallback?: string }) {
  const router = useRouter();
  return <Link className="back-link" href={fallback} onClick={(event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    router.push(getPostReturnHref(slug, fallback));
  }}>← Back to previous page</Link>;
}
