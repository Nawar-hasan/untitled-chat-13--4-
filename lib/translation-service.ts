/**
 * خدمة الترجمة التلقائية
 * تستخدم لترجمة المحتوى القادم من LearnWorlds
 */

// Cache للترجمات لتجنب طلبات متكررة
const translationCache = new Map<string, string>()

// مفتاح التخزين المحلي
const CACHE_STORAGE_KEY = "innovologia_translations"

/**
 * تحميل الترجمات المخزنة من localStorage
 */
function loadCachedTranslations(): void {
  if (typeof window === "undefined") return
  
  try {
    const stored = localStorage.getItem(CACHE_STORAGE_KEY)
    if (stored) {
      const parsed = JSON.parse(stored)
      Object.entries(parsed).forEach(([key, value]) => {
        translationCache.set(key, value as string)
      })
    }
  } catch (error) {
    console.error("Error loading cached translations:", error)
  }
}

/**
 * حفظ الترجمات في localStorage
 */
function saveCachedTranslations(): void {
  if (typeof window === "undefined") return
  
  try {
    const cacheObject: Record<string, string> = {}
    translationCache.forEach((value, key) => {
      cacheObject[key] = value
    })
    localStorage.setItem(CACHE_STORAGE_KEY, JSON.stringify(cacheObject))
  } catch (error) {
    console.error("Error saving cached translations:", error)
  }
}

/**
 * إنشاء مفتاح للتخزين المؤقت
 */
function getCacheKey(text: string, targetLang: string): string {
  return `${targetLang}:${text.substring(0, 100)}`
}

/**
 * ترجمة نص باستخدام Google Translate API المجانية
 */
async function translateWithGoogle(text: string, targetLang: string): Promise<string> {
  try {
    const sourceLang = targetLang === "en" ? "ar" : "en"
    
    const response = await fetch(
      `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${sourceLang}&tl=${targetLang}&dt=t&q=${encodeURIComponent(text)}`
    )
    
    if (!response.ok) {
      throw new Error("Translation request failed")
    }
    
    const data = await response.json()
    
    // Google Translate returns nested arrays
    if (data && data[0]) {
      let translatedText = ""
      for (const item of data[0]) {
        if (item[0]) {
          translatedText += item[0]
        }
      }
      return translatedText
    }
    
    return text
  } catch (error) {
    console.error("Translation error:", error)
    return text
  }
}

/**
 * ترجمة نص واحد
 */
export async function translateText(
  text: string,
  targetLang: "en" | "ar"
): Promise<string> {
  if (!text || text.trim() === "") return text
  
  // تحميل الترجمات المخزنة
  if (translationCache.size === 0) {
    loadCachedTranslations()
  }
  
  // التحقق من الـ cache
  const cacheKey = getCacheKey(text, targetLang)
  if (translationCache.has(cacheKey)) {
    return translationCache.get(cacheKey)!
  }
  
  // إذا كان النص بالفعل باللغة المستهدفة، لا نترجمه
  const isArabic = /[\u0600-\u06FF]/.test(text)
  if ((targetLang === "ar" && isArabic) || (targetLang === "en" && !isArabic)) {
    return text
  }
  
  // ترجمة النص
  const translated = await translateWithGoogle(text, targetLang)
  
  // حفظ في الـ cache
  translationCache.set(cacheKey, translated)
  saveCachedTranslations()
  
  return translated
}

/**
 * ترجمة كائن كامل (مثل دورة)
 */
export async function translateObject<T extends Record<string, any>>(
  obj: T,
  targetLang: "en" | "ar",
  fieldsToTranslate: (keyof T)[]
): Promise<T> {
  const translated = { ...obj }
  
  for (const field of fieldsToTranslate) {
    const value = obj[field]
    if (typeof value === "string" && value.trim()) {
      (translated as any)[field] = await translateText(value, targetLang)
    }
  }
  
  return translated
}

/**
 * ترجمة مصفوفة من الكائنات
 */
export async function translateArray<T extends Record<string, any>>(
  items: T[],
  targetLang: "en" | "ar",
  fieldsToTranslate: (keyof T)[]
): Promise<T[]> {
  return Promise.all(
    items.map(item => translateObject(item, targetLang, fieldsToTranslate))
  )
}

/**
 * Hook للترجمة في React components
 */
export function useTranslation() {
  return {
    translateText,
    translateObject,
    translateArray,
  }
}

/**
 * مسح الترجمات المخزنة
 */
export function clearTranslationCache(): void {
  translationCache.clear()
  if (typeof window !== "undefined") {
    localStorage.removeItem(CACHE_STORAGE_KEY)
  }
}
