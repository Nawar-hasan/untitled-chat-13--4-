"use client"

import { useState, useEffect, useCallback } from "react"
import { useLanguage } from "@/lib/language-context"
import { translateText, translateObject, translateArray } from "@/lib/translation-service"

/**
 * Hook لترجمة نص واحد
 */
export function useTranslatedText(text: string | undefined | null): {
  translated: string
  isLoading: boolean
} {
  const { language } = useLanguage()
  const [translated, setTranslated] = useState(text || "")
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (!text) {
      setTranslated("")
      return
    }

    // إذا كانت اللغة عربية والنص عربي، أو إنجليزية والنص إنجليزي
    const isArabicText = /[\u0600-\u06FF]/.test(text)
    const isArabicLang = language === "ar"
    
    if ((isArabicText && isArabicLang) || (!isArabicText && !isArabicLang)) {
      setTranslated(text)
      return
    }

    setIsLoading(true)
    translateText(text, language)
      .then(result => {
        setTranslated(result)
      })
      .catch(() => {
        setTranslated(text)
      })
      .finally(() => {
        setIsLoading(false)
      })
  }, [text, language])

  return { translated, isLoading }
}

/**
 * Hook لترجمة كائن (مثل دورة أو مقالة)
 */
export function useTranslatedObject<T extends Record<string, any>>(
  obj: T | null | undefined,
  fieldsToTranslate: (keyof T)[]
): {
  translated: T | null
  isLoading: boolean
} {
  const { language } = useLanguage()
  const [translated, setTranslated] = useState<T | null>(obj || null)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (!obj) {
      setTranslated(null)
      return
    }

    // تحقق إذا كان المحتوى يحتاج ترجمة
    const sampleField = obj[fieldsToTranslate[0]]
    if (typeof sampleField === "string") {
      const isArabicText = /[\u0600-\u06FF]/.test(sampleField)
      const isArabicLang = language === "ar"
      
      if ((isArabicText && isArabicLang) || (!isArabicText && !isArabicLang)) {
        setTranslated(obj)
        return
      }
    }

    setIsLoading(true)
    translateObject(obj, language, fieldsToTranslate)
      .then(result => {
        setTranslated(result)
      })
      .catch(() => {
        setTranslated(obj)
      })
      .finally(() => {
        setIsLoading(false)
      })
  }, [obj, language, fieldsToTranslate.join(",")])

  return { translated, isLoading }
}

/**
 * Hook لترجمة مصفوفة من الكائنات
 */
export function useTranslatedArray<T extends Record<string, any>>(
  items: T[] | null | undefined,
  fieldsToTranslate: (keyof T)[]
): {
  translated: T[]
  isLoading: boolean
} {
  const { language } = useLanguage()
  const [translated, setTranslated] = useState<T[]>(items || [])
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (!items || items.length === 0) {
      setTranslated([])
      return
    }

    // تحقق إذا كان المحتوى يحتاج ترجمة (نأخذ عينة من أول عنصر)
    const sampleField = items[0][fieldsToTranslate[0]]
    if (typeof sampleField === "string") {
      const isArabicText = /[\u0600-\u06FF]/.test(sampleField)
      const isArabicLang = language === "ar"
      
      if ((isArabicText && isArabicLang) || (!isArabicText && !isArabicLang)) {
        setTranslated(items)
        return
      }
    }

    setIsLoading(true)
    translateArray(items, language, fieldsToTranslate)
      .then(result => {
        setTranslated(result)
      })
      .catch(() => {
        setTranslated(items)
      })
      .finally(() => {
        setIsLoading(false)
      })
  }, [items, language, fieldsToTranslate.join(",")])

  return { translated, isLoading }
}

/**
 * Hook للترجمة المباشرة (يمكن استدعاؤه يدوياً)
 */
export function useTranslate() {
  const { language } = useLanguage()
  
  const translate = useCallback(async (text: string): Promise<string> => {
    if (!text) return ""
    return translateText(text, language)
  }, [language])
  
  const translateObj = useCallback(async <T extends Record<string, any>>(
    obj: T,
    fields: (keyof T)[]
  ): Promise<T> => {
    return translateObject(obj, language, fields)
  }, [language])
  
  const translateArr = useCallback(async <T extends Record<string, any>>(
    items: T[],
    fields: (keyof T)[]
  ): Promise<T[]> => {
    return translateArray(items, language, fields)
  }, [language])
  
  return {
    translate,
    translateObj,
    translateArr,
    currentLanguage: language,
  }
}
