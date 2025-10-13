"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { useToast } from "@/hooks/use-toast"
import { Button } from "@/components/ui/button"

export default function ResumePage() {
  const [language, setLanguage] = useState<"zh" | "vi">("zh")
  const [theme, setTheme] = useState<"light" | "dark">("light")
  const { toast } = useToast()

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [theme])

  const copyStudentId = () => {
    const studentId = "114011145"
    navigator.clipboard.writeText(studentId)
    toast({
      title: language === "zh" ? "已複製" : "Đã sao chép",
      description: language === "zh" ? "學號已複製到剪貼簿" : "Mã số sinh viên đã được sao chép",
    })
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4 transition-colors">
      <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 transition-colors">
        {/* Language Switcher and Theme Toggle */}
        <div className="flex justify-between items-center mb-8">
          {/* Theme Toggle */}
          <Button
            variant="outline"
            size="icon"
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            className="dark:border-gray-600"
          >
            {theme === "light" ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2" />
                <path d="M12 20v2" />
                <path d="m4.93 4.93 1.41 1.41" />
                <path d="m17.66 17.66 1.41 1.41" />
                <path d="M2 12h2" />
                <path d="M20 12h2" />
                <path d="m6.34 17.66-1.41 1.41" />
                <path d="m19.07 4.93-1.41 1.41" />
              </svg>
            )}
          </Button>

          {/* Language Buttons */}
          <div className="flex gap-3">
            <button
              onClick={() => setLanguage("zh")}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                language === "zh"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
              }`}
            >
              中文
            </button>
            <button
              onClick={() => setLanguage("vi")}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                language === "vi"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
              }`}
            >
              Tiếng Việt
            </button>
          </div>
        </div>

        <header className="border-b-2 border-gray-100 dark:border-gray-700 pb-8 mb-8">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            {/* Profile Photo - Left Side */}
            <div className="flex-shrink-0">
              <div className="relative w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden ring-4 ring-blue-100 dark:ring-blue-900 shadow-lg">
                <Image src="/profile.jpg" alt="Profile Photo" fill className="object-cover" priority />
              </div>
            </div>

            {/* Name, Info and Introduction - Right Side (Merged) */}
            <div className="flex-1">
              <h1 className="text-3xl md:text-4xl font-bold text-blue-900 dark:text-blue-300 mb-3">
                {language === "zh" ? "冒文進 (Mào Văn Tiến)" : "Mào Văn Tiến"}
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-3">
                {language === "zh" ? "亞洲大學 越南留學生" : "Du học sinh Việt Nam tại trường Đại học Á Châu"}
              </p>
              <div className="flex items-center gap-2 mb-2">
                <p className="text-gray-500 dark:text-gray-400">{language === "zh" ? "學號" : "MSSV"}: 114011145</p>
                <Button variant="ghost" size="icon" onClick={copyStudentId} className="h-8 w-8">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
                    <path d="M4 16c-1.1 0-2-.9-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
                  </svg>
                </Button>
              </div>
              <p className="text-gray-500 dark:text-gray-400 mb-4">chaunguyenbao59@gmail.com</p>

              {/* Introduction Details (Merged without separate heading/box) */}
              {language === "zh" ? (
                <div className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed space-y-2 mt-4 pt-4 border-t border-gray-200 dark:border-gray-600">
                  <p>
                    <strong className="text-gray-900 dark:text-gray-100">出生日期：</strong>2006年7月15日
                  </p>
                  <p>
                    <strong className="text-gray-900 dark:text-gray-100">身份：</strong>台灣越南留學生
                  </p>
                  <p>
                    <strong className="text-gray-900 dark:text-gray-100">居住地：</strong>台灣台中
                  </p>
                  <p>
                    <strong className="text-gray-900 dark:text-gray-100">工作經驗：</strong>
                    概念思考、作品運用與藝術作品分析、演繹想像等
                  </p>
                </div>
              ) : (
                <div className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed space-y-2 mt-4 pt-4 border-t border-gray-200 dark:border-gray-600">
                  <p>
                    <strong className="text-gray-900 dark:text-gray-100">Sinh năm：</strong>2006/07/15
                  </p>
                  <p>
                    <strong className="text-gray-900 dark:text-gray-100">Thân phận：</strong>Là du học sinh Việt Nam tại
                    Đài Loan
                  </p>
                  <p>
                    <strong className="text-gray-900 dark:text-gray-100">Nơi cư trú：</strong>Đài Trung, Đài Loan
                  </p>
                  <p>
                    <strong className="text-gray-900 dark:text-gray-100">Kinh nghiệm làm việc：</strong>
                    Tư duy ý tưởng, sử dụng tác phẩm và phân tích tác phẩm nghệ thuật, diễn tưởng…
                  </p>
                </div>
              )}
            </div>
          </div>
        </header>
      </div>
    </div>
  )
}
