import type { Metadata } from "next"
import BlogPostClient from "./BlogPostClient"

const blogTitles: Record<string, { ar: string; en: string }> = {
  "innovation-culture-building": {
    ar: "كيف تبني ثقافة الابتكار في مؤسستك",
    en: "How to Build an Innovation Culture in Your Organization"
  },
  "design-thinking-practical-guide": {
    ar: "دليلك العملي للتفكير التصميمي",
    en: "Your Practical Guide to Design Thinking"
  },
  "creative-brainstorming-techniques": {
    ar: "تقنيات العصف الذهني الإبداعي",
    en: "Creative Brainstorming Techniques"
  },
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const title = blogTitles[params.slug]
  if (!title) return { title: "Article Not Found | Innovologia" }

  return {
    title: `${title.ar} | Innovologia`,
    description: `${title.en} - Innovologia Blog`,
  }
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  return <BlogPostClient slug={params.slug} />
}
