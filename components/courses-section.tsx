"use client"

import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useLanguage } from "@/lib/language-context"
import { Skeleton } from "@/components/ui/skeleton"

interface Course {
  id: string
  title: string
  description: string
  courseImage?: string
  price: number
  slug?: string
  metadata?: {
    code?: string
    level?: string
    duration_weeks?: string
  }
}

export function CoursesSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [courses, setCourses] = useState<Course[]>([])
  const [loading, setLoading] = useState(true)
  const sectionRef = useRef<HTMLDivElement>(null)
  const { language } = useLanguage()
  const isArabic = language === "ar"

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await fetch("/api/courses")
        if (response.ok) {
          const data = await response.json()
          // Take first 3 courses
          setCourses(data.courses?.slice(0, 3) || [])
        }
      } catch (err) {
        console.error("[v0] Error fetching courses:", err)
      } finally {
        setLoading(false)
      }
    }
    fetchCourses()
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [])

  return (
    <section ref={sectionRef} className="relative py-24 overflow-hidden bg-background">
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-400 dark:bg-purple-500/20 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-violet-400 dark:bg-violet-500/20 rounded-full blur-3xl animate-pulse-glow" />
      </div>

      <div className="container relative mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-gray-900 dark:text-white leading-tight">
            <span className="bg-gradient-to-r from-purple-600 via-violet-500 to-purple-600 bg-clip-text text-transparent">
              {isArabic ? "طريقك إلى اعتماد معهد الابتكار العالمي" : "Your Path to Global Innovation Institute Certification"}
            </span>
          </h2>
          <p className="text-lg md:text-xl text-gray-700 dark:text-white max-w-3xl mx-auto leading-relaxed text-center">
            {isArabic 
              ? "محتوى تعليمي، تمارين تطبيقية، اختبارات قصيرة، ومحاكاة على Miro - كل ما تحتاجه لاجتياز الاختبارات بثقة"
              : "Educational content, practical exercises, quizzes, and Miro simulations - everything you need to pass exams with confidence"}
          </p>
        </div>

        {/* Courses Cards */}
        <div className="relative max-w-7xl mx-auto mb-12">
          {loading ? (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="liquid-glass-enhanced rounded-3xl p-8">
                  <Skeleton className="w-24 h-24 rounded-full mb-6" />
                  <Skeleton className="h-8 w-3/4 mb-3" />
                  <Skeleton className="h-4 w-full mb-2" />
                  <Skeleton className="h-4 w-5/6 mb-6" />
                  <Skeleton className="h-12 w-full" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-6">
              {courses.map((course, index) => (
                <div
                  key={course.id}
                  className={`group relative transition-all duration-700 ${
                    isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
                  }`}
                  style={{ transitionDelay: `${index * 200}ms` }}
                >
                  <div className="relative h-full">
                    <div className="absolute -inset-1 bg-gradient-to-r from-purple-500 to-violet-500 rounded-3xl blur opacity-20 group-hover:opacity-40 transition duration-500" />

                    <div className="relative h-full liquid-glass-enhanced rounded-3xl p-8 shadow-2xl transform group-hover:-translate-y-2 group-hover:shadow-[0_20px_60px_-15px_rgba(139,92,246,0.3)] transition-all duration-500 border border-border/50">
                      <div className="flex items-start justify-between mb-6">
                        <div className="relative w-24 h-24 transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                          <Image
                            src={course.courseImage || "/cinp-badge.png"}
                            alt={course.title}
                            fill
                            className="object-contain drop-shadow-lg"
                          />
                        </div>
                        <div className={isArabic ? "text-right" : "text-left"}>
                          <div className="inline-block px-4 py-1.5 rounded-full text-white text-sm font-bold bg-gradient-to-br from-purple-600 to-violet-600 shadow-lg">
                            {course.metadata?.code || "CERT"}
                          </div>
                          <p className="text-xs text-gray-700 dark:text-white mt-1">
                            {course.metadata?.level || (isArabic ? "متقدم" : "Advanced")}
                          </p>
                        </div>
                      </div>

                      <div className="mb-6 space-y-3">
                        <h3 className={`text-2xl md:text-3xl font-bold text-gray-900 dark:text-white leading-tight ${isArabic ? "text-right" : "text-left"}`}>
                          {course.title}
                        </h3>
                        <p className={`text-gray-700 dark:text-white leading-relaxed text-base line-clamp-3 ${isArabic ? "text-right" : "text-left"}`}>
                          {course.description}
                        </p>
                      </div>

                      {/* Duration */}
                      <div className={`flex items-center gap-2 mb-6 text-gray-700 dark:text-white ${isArabic ? "justify-end" : "justify-start"}`}>
                        <span className="text-base font-medium">
                          {course.metadata?.duration_weeks 
                            ? `${course.metadata.duration_weeks} ${isArabic ? "أسابيع" : "weeks"}`
                            : isArabic ? "6 أسابيع" : "6 weeks"}
                        </span>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                      </div>

                      <Link href={`/courses/${course.slug || course.id}`}>
                        <Button className="w-full bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700 text-white font-bold py-6 rounded-xl shadow-lg transform group-hover:scale-105 transition-all duration-300 text-lg">
                          <span>{isArabic ? "اعرف المزيد" : "Learn More"}</span>
                          <ArrowLeft className={`w-5 h-5 ${isArabic ? "mr-2" : "ml-2 rotate-180"}`} />
                        </Button>
                      </Link>

                      {/* Shine Effect */}
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000 rounded-3xl" />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="text-center">
          <Link href="/courses">
            <Button
              size="lg"
              className="bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700 text-white border-0 px-8 py-6 rounded-xl font-bold text-lg shadow-2xl hover:shadow-purple-500/50 transform hover:scale-105 transition-all duration-300"
            >
              {isArabic ? "استعرض الدورات" : "Browse Courses"}
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
