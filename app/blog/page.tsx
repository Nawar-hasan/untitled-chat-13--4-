"use client"

import { SiteHeader } from "@/components/site-header"
import { Calendar, Clock, Heart, MessageCircle, Share2 } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { useLanguage } from "@/lib/language-context"

const blogPosts = [
  {
    id: 1,
    slug: "innovation-culture-building",
    title: {
      ar: "كيف تبني ثقافة الابتكار في مؤسستك",
      en: "How to Build an Innovation Culture in Your Organization"
    },
    excerpt: {
      ar: "الابتكار ليس حدثاً عابراً، بل ثقافة مستدامة تحتاج إلى بيئة داعمة وقيادة ملهمة. اكتشف الخطوات العملية لبناء ثقافة ابتكار حقيقية.",
      en: "Innovation is not a passing event, but a sustainable culture that needs a supportive environment and inspiring leadership. Discover practical steps to build a real innovation culture."
    },
    image: "/blog/innovation-culture.jpg",
    date: "2025-01-15",
    readTime: { ar: "8 دقائق", en: "8 min read" },
    likes: 124,
    comments: 23,
  },
  {
    id: 2,
    slug: "design-thinking-practical-guide",
    title: {
      ar: "دليلك العملي للتفكير التصميمي",
      en: "Your Practical Guide to Design Thinking"
    },
    excerpt: {
      ar: "التفكير التصميمي منهجية قوية لحل المشكلات المعقدة. تعلم كيف تطبق مراحله الخمس لتحويل التحديات إلى فرص إبداعية.",
      en: "Design thinking is a powerful methodology for solving complex problems. Learn how to apply its five phases to turn challenges into creative opportunities."
    },
    image: "/blog/design-thinking.jpg",
    date: "2025-01-10",
    readTime: { ar: "12 دقيقة", en: "12 min read" },
    likes: 189,
    comments: 34,
  },
  {
    id: 3,
    slug: "creative-brainstorming-techniques",
    title: {
      ar: "تقنيات العصف الذهني الإبداعي",
      en: "Creative Brainstorming Techniques"
    },
    excerpt: {
      ar: "العصف الذهني أكثر من مجرد جلسة اقتراحات. تعرف على أفضل التقنيات والأدوات لتحفيز الإبداع الجماعي وتوليد أفكار مبتكرة.",
      en: "Brainstorming is more than just a suggestion session. Learn about the best techniques and tools to stimulate collective creativity and generate innovative ideas."
    },
    image: "/blog/brainstorming.jpg",
    date: "2025-01-05",
    readTime: { ar: "6 دقائق", en: "6 min read" },
    likes: 97,
    comments: 18,
  },
  {
    id: 4,
    slug: "innovation-certifications-guide",
    title: {
      ar: "دليل شهادات الابتكار الاحترافية",
      en: "Guide to Professional Innovation Certifications"
    },
    excerpt: {
      ar: "شهادات معهد الابتكار العالمي تفتح لك آفاقاً جديدة. تعرف على مسارات الشهادات المتاحة وكيف تختار المناسب لمسيرتك المهنية.",
      en: "Global Innovation Institute certifications open new horizons for you. Learn about available certification paths and how to choose the right one for your career."
    },
    image: "/blog/certifications.jpg",
    date: "2024-12-28",
    readTime: { ar: "10 دقائق", en: "10 min read" },
    likes: 156,
    comments: 29,
  },
  {
    id: 5,
    slug: "successful-hackathon-organization",
    title: {
      ar: "تنظيم هاكاثون ناجح: من الفكرة للتنفيذ",
      en: "Organizing a Successful Hackathon: From Idea to Execution"
    },
    excerpt: {
      ar: "الهاكاثونات أداة قوية لتحفيز الابتكار. اكتشف أسرار تنظيم هاكاثون ناجح يحقق أهدافك ويلهم المشاركين.",
      en: "Hackathons are a powerful tool to stimulate innovation. Discover the secrets of organizing a successful hackathon that achieves your goals and inspires participants."
    },
    image: "/blog/hackathon.jpg",
    date: "2024-12-20",
    readTime: { ar: "9 دقائق", en: "9 min read" },
    likes: 142,
    comments: 31,
  },
  {
    id: 6,
    slug: "innovation-trends-2025",
    title: {
      ar: "اتجاهات الابتكار في 2025",
      en: "Innovation Trends in 2025"
    },
    excerpt: {
      ar: "ما هي التوجهات الكبرى التي ستشكل مستقبل الابتكار؟ نظرة شاملة على التقنيات والأساليب الناشئة التي يجب أن تعرفها.",
      en: "What are the major trends that will shape the future of innovation? A comprehensive look at emerging technologies and methods you need to know."
    },
    image: "/blog/trends-2025.jpg",
    date: "2024-12-15",
    readTime: { ar: "11 دقيقة", en: "11 min read" },
    likes: 213,
    comments: 45,
  },
]

export default function BlogPage() {
  const { language } = useLanguage()
  const isArabic = language === "ar"
  
  return (
    <div className="min-h-screen bg-background" dir={isArabic ? "rtl" : "ltr"}>
      <SiteHeader />

      <main className="container mx-auto px-4 py-16 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <h1
            className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-4"
            style={{ fontFamily: "var(--font-rubik)" }}
          >
            {isArabic ? "المدونة" : "Blog"}
          </h1>
          <p
            className="text-xl text-gray-700 dark:text-white max-w-2xl mx-auto leading-relaxed"
            style={{ fontFamily: "var(--font-rubik)" }}
          >
            {isArabic 
              ? "أفكار ملهمة وقصص نجاح وأدوات عملية لرحلتك في عالم الابتكار"
              : "Inspiring ideas, success stories, and practical tools for your journey in the world of innovation"}
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="group"
              style={{
                animationDelay: `${index * 100}ms`,
              }}
            >
              <article className="liquid-glass-enhanced rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-violet-500/20 transition-all duration-500 hover:scale-[1.02] hover:-translate-y-2 h-full flex flex-col">
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">
                  {/* Meta */}
                  <div className="flex items-center gap-4 mb-3 text-sm text-gray-600 dark:text-white">
                    <span className="flex items-center gap-1" style={{ fontFamily: "var(--font-rubik)" }}>
                      <Calendar className="h-4 w-4" />
                      {new Date(post.date).toLocaleDateString(isArabic ? "ar-EG" : "en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </span>
                    <span className="flex items-center gap-1" style={{ fontFamily: "var(--font-rubik)" }}>
                      <Clock className="h-4 w-4" />
                      {isArabic ? post.readTime.ar : post.readTime.en}
                    </span>
                  </div>

                  {/* Title */}
                  <h2
                    className="text-2xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-[#551FBD] dark:group-hover:text-[#53FBA1] transition-colors line-clamp-2"
                    style={{ fontFamily: "var(--font-rubik)" }}
                  >
                    {isArabic ? post.title.ar : post.title.en}
                  </h2>

                  {/* Excerpt */}
                  <p
                    className="text-gray-700 dark:text-white leading-relaxed mb-4 flex-1 line-clamp-3"
                    style={{ fontFamily: "var(--font-rubik)" }}
                  >
                    {isArabic ? post.excerpt.ar : post.excerpt.en}
                  </p>

                  {/* Engagement */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-white/10">
                    <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-white">
                      <span className="flex items-center gap-1">
                        <Heart className="h-4 w-4" />
                        {post.likes}
                      </span>
                      <span className="flex items-center gap-1">
                        <MessageCircle className="h-4 w-4" />
                        {post.comments}
                      </span>
                    </div>
                    <Share2 className="h-4 w-4 text-gray-600 dark:text-white hover:text-[#551FBD] dark:hover:text-[#53FBA1] transition-colors cursor-pointer" />
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>

        {/* Load More Button */}
        <div className="text-center mt-12">
          <button
            className="px-8 py-4 bg-gradient-to-r from-[#551FBD] to-[#7C3AED] text-white font-bold rounded-full
                       hover:shadow-[0_0_30px_rgba(85,31,189,0.5)] hover:scale-105 transition-all duration-300"
            style={{ fontFamily: "var(--font-rubik)" }}
          >
            {isArabic ? "تحميل المزيد من المقالات" : "Load More Articles"}
          </button>
        </div>
      </main>
    </div>
  )
}
