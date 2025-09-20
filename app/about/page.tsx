"use client"

import { useLanguage } from "@/contexts/language-context"
import { Shield, Users, Target, Award, Globe, Heart } from "lucide-react"

export default function AboutPage() {
  const { t } = useLanguage()

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 relative overflow-hidden">
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-cyan-400/30 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Shield className="h-12 w-12 text-cyan-400 animate-pulse" />
            <h1 className="text-5xl font-bold text-white">
              {t("about")} <span className="text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]">Navik</span>
            </h1>
          </div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">{t("aboutDescription")}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-slate-800/50 backdrop-blur-sm border border-cyan-500/20 rounded-xl p-8 hover:border-cyan-400/40 transition-all duration-300 hover:shadow-[0_0_30px_rgba(34,211,238,0.2)]">
            <Target className="h-10 w-10 text-cyan-400 mb-4" />
            <h3 className="text-2xl font-bold text-white mb-4">{t("ourMission")}</h3>
            <p className="text-gray-300 leading-relaxed">{t("missionDescription")}</p>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm border border-cyan-500/20 rounded-xl p-8 hover:border-cyan-400/40 transition-all duration-300 hover:shadow-[0_0_30px_rgba(34,211,238,0.2)]">
            <Globe className="h-10 w-10 text-cyan-400 mb-4" />
            <h3 className="text-2xl font-bold text-white mb-4">{t("ourVision")}</h3>
            <p className="text-gray-300 leading-relaxed">{t("visionDescription")}</p>
          </div>
        </div>

        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center text-white mb-12">{t("keyFeatures")}</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-slate-800/30 backdrop-blur-sm border border-cyan-500/20 rounded-lg p-6 text-center hover:border-cyan-400/40 transition-all duration-300">
              <Users className="h-8 w-8 text-cyan-400 mx-auto mb-4" />
              <h4 className="text-lg font-semibold text-white mb-2">{t("communityDriven")}</h4>
              <p className="text-gray-400 text-sm">{t("communityDescription")}</p>
            </div>

            <div className="bg-slate-800/30 backdrop-blur-sm border border-cyan-500/20 rounded-lg p-6 text-center hover:border-cyan-400/40 transition-all duration-300">
              <Award className="h-8 w-8 text-cyan-400 mx-auto mb-4" />
              <h4 className="text-lg font-semibold text-white mb-2">{t("expertAnalysis")}</h4>
              <p className="text-gray-400 text-sm">{t("analysisDescription")}</p>
            </div>

            <div className="bg-slate-800/30 backdrop-blur-sm border border-cyan-500/20 rounded-lg p-6 text-center hover:border-cyan-400/40 transition-all duration-300">
              <Heart className="h-8 w-8 text-cyan-400 mx-auto mb-4" />
              <h4 className="text-lg font-semibold text-white mb-2">{t("safetyFirst")}</h4>
              <p className="text-gray-400 text-sm">{t("safetyDescription")}</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-cyan-900/20 to-blue-900/20 backdrop-blur-sm border border-cyan-500/20 rounded-xl p-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-8">{t("ourImpact")}</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div>
              <div className="text-3xl font-bold text-cyan-400 mb-2">50,000+</div>
              <div className="text-gray-300">{t("usersProtected")}</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-cyan-400 mb-2">1,200+</div>
              <div className="text-gray-300">{t("hazardsReported")}</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-cyan-400 mb-2">24/7</div>
              <div className="text-gray-300">{t("monitoring")}</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-cyan-400 mb-2">15+</div>
              <div className="text-gray-300">{t("coastalStates")}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
