"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, Shield, Globe, Fish } from "lucide-react"
import Link from "next/link"
import { useLanguage } from "@/contexts/language-context"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const { language, setLanguage, t } = useLanguage()

  const languages = [
    { code: "en", name: "English" },
    { code: "hi", name: "हिंदी" },
    { code: "ta", name: "தமிழ்" },
    { code: "te", name: "తెలుగు" },
    { code: "bn", name: "বাংলা" },
    { code: "mr", name: "मराठी" },
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-cyan-500/30 transition-all duration-300 neon-nav-glow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 group">
            <Shield className="h-8 w-8 text-cyan-400 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12 neon-glow-icon" />
            <span className="text-xl font-semibold text-white transition-colors duration-300 group-hover:text-cyan-300 neon-glow-text">
              Navik
            </span>
          </Link>

          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline gap-8">
              <Link
                href="/"
                className="text-cyan-200 hover:text-cyan-400 transition-all duration-300 hover:scale-105 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-cyan-400 after:transition-all after:duration-300 hover:after:w-full neon-link"
              >
                {t("home")}
              </Link>
              <Link
                href="/report"
                className="text-cyan-200 hover:text-cyan-400 transition-all duration-300 hover:scale-105 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-cyan-400 after:transition-all after:duration-300 hover:after:w-full neon-link"
              >
                {t("report")}
              </Link>
              <a
                href="/#alerts"
                className="text-cyan-200 hover:text-cyan-400 transition-all duration-300 hover:scale-105 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-cyan-400 after:transition-all after:duration-300 hover:after:w-full neon-link"
              >
                {t("alerts")}
              </a>
              <Link
                href="/ocean-life"
                className="text-cyan-200 hover:text-cyan-400 transition-all duration-300 hover:scale-105 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-cyan-400 after:transition-all after:duration-300 hover:after:w-full neon-link flex items-center gap-1"
              >
                <Fish className="w-4 h-4" />
                {t("oceanLife")}
              </Link>
              <Link
                href="/about"
                className="text-cyan-200 hover:text-cyan-400 transition-all duration-300 hover:scale-105 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-cyan-400 after:transition-all after:duration-300 hover:after:w-full neon-link"
              >
                {t("about")}
              </Link>
              <Link
                href="/map"
                className="text-cyan-200 hover:text-cyan-400 transition-all duration-300 hover:scale-105 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-cyan-400 after:transition-all after:duration-300 hover:after:w-full neon-link"
              >
                {t("map") || "Map"}
              </Link>
              <div className="relative group">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-cyan-200 hover:text-cyan-400 transition-all duration-300"
                >
                  <Globe className="w-4 h-4 mr-1" />
                  {languages.find((l) => l.code === language)?.name}
                </Button>
                <div className="absolute top-full right-0 mt-2 bg-slate-800/95 backdrop-blur-md border border-cyan-500/30 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => setLanguage(lang.code as any)}
                      className="block w-full text-left px-4 py-2 text-cyan-200 hover:text-cyan-400 hover:bg-cyan-500/10 transition-colors first:rounded-t-lg last:rounded-b-lg"
                    >
                      {lang.name}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Link
                  href="/login"
                  className="text-cyan-200 hover:text-cyan-400 transition-all duration-300 hover:scale-105 neon-link"
                >
                  {t("login")}
                </Link>
                <Button
                  asChild
                  variant="default"
                  size="sm"
                  className="bg-cyan-600 hover:bg-cyan-500 text-white transition-all duration-300 hover:scale-105 neon-button-cyan"
                >
                  <Link href="/register">{t("register")}</Link>
                </Button>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="transition-all duration-300 hover:scale-105 bg-transparent border-red-400 text-red-400 hover:bg-red-400 hover:text-white neon-emergency-button"
              >
                {t("emergency")}
              </Button>
            </div>
          </div>

          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(!isOpen)}
              className="transition-transform duration-300 hover:scale-110 text-cyan-400 hover:text-cyan-300"
            >
              {isOpen ? (
                <X className="h-6 w-6 transition-transform duration-300 rotate-90" />
              ) : (
                <Menu className="h-6 w-6 transition-transform duration-300" />
              )}
            </Button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden animate-in slide-in-from-top-2 duration-300">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-slate-900/95 border-b border-cyan-500/30 backdrop-blur-md">
            <Link
              href="/"
              className="block px-3 py-2 text-cyan-200 hover:text-cyan-400 transition-all duration-300 hover:translate-x-2 neon-link"
            >
              {t("home")}
            </Link>
            <Link
              href="/report"
              className="block px-3 py-2 text-cyan-200 hover:text-cyan-400 transition-all duration-300 hover:translate-x-2 neon-link"
            >
              {t("report")}
            </Link>
            <a
              href="/#alerts"
              className="block px-3 py-2 text-cyan-200 hover:text-cyan-400 transition-all duration-300 hover:translate-x-2 neon-link"
            >
              {t("alerts")}
            </a>
            <Link
              href="/ocean-life"
              className="block px-3 py-2 text-cyan-200 hover:text-cyan-400 transition-all duration-300 hover:translate-x-2 neon-link flex items-center gap-1"
            >
              <Fish className="w-4 h-4" />
              {t("oceanLife")}
            </Link>
            <Link
              href="/about"
              className="block px-3 py-2 text-cyan-200 hover:text-cyan-400 transition-all duration-300 hover:translate-x-2 neon-link"
            >
              {t("about")}
            </Link>
            <Link
              href="/map"
              className="block px-3 py-2 text-cyan-200 hover:text-cyan-400 transition-all duration-300 hover:translate-x-2 neon-link"
            >
              {t("map") || "Map"}
            </Link>
            <Link
              href="/login"
              className="block px-3 py-2 text-cyan-200 hover:text-cyan-400 transition-all duration-300 hover:translate-x-2 neon-link"
            >
              {t("login")}
            </Link>
            <div className="px-3 py-2">
              <Button
                asChild
                variant="default"
                size="sm"
                className="w-full mb-2 bg-cyan-600 hover:bg-cyan-500 text-white transition-all duration-300 hover:scale-105 neon-button-cyan"
              >
                <Link href="/register">{t("register")}</Link>
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="w-full transition-all duration-300 hover:scale-105 bg-transparent border-red-400 text-red-400 hover:bg-red-400 hover:text-white neon-emergency-button"
              >
                {t("emergency")}
              </Button>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .neon-nav-glow {
          box-shadow: 0 4px 20px rgba(34, 211, 238, 0.1);
        }
        
        .neon-glow-icon {
          filter: drop-shadow(0 0 8px rgba(34, 211, 238, 0.6));
        }
        
        .neon-glow-text {
          text-shadow: 0 0 10px rgba(34, 211, 238, 0.4);
        }
        
        .neon-link:hover {
          text-shadow: 0 0 8px rgba(34, 211, 238, 0.6);
        }
        
        .neon-button-cyan {
          box-shadow: 0 0 15px rgba(34, 211, 238, 0.3);
        }
        
        .neon-button-cyan:hover {
          box-shadow: 0 0 25px rgba(34, 211, 238, 0.5);
        }
        
        .neon-emergency-button {
          box-shadow: 0 0 15px rgba(248, 113, 113, 0.3);
        }
        
        .neon-emergency-button:hover {
          box-shadow: 0 0 25px rgba(248, 113, 113, 0.5);
        }
      `}</style>
    </nav>
  )
}
