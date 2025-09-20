"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, Users, BarChart3, UserCheck, ArrowRight } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useLanguage } from "@/contexts/language-context"

export default function RoleSelectionPage() {
  const [selectedRole, setSelectedRole] = useState<string>("")
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const { t } = useLanguage()

  const roles = [
    {
      id: "citizen",
      title: t("citizen"),
      description: t("citizenDesc"),
      icon: Users,
      color: "cyan",
      features: ["Report hazards", "Receive alerts", "Community updates", "Safety tips"],
    },
    {
      id: "official",
      title: t("official"),
      description: t("officialDesc"),
      icon: UserCheck,
      color: "blue",
      features: ["Manage alerts", "Coordinate responses", "Access analytics", "Emergency protocols"],
    },
    {
      id: "analyst",
      title: t("analyst"),
      description: t("analystDesc"),
      icon: BarChart3,
      color: "teal",
      features: ["Data analysis", "Pattern recognition", "Generate reports", "Predictive insights"],
    },
  ]

  const handleRoleSelect = (roleId: string) => {
    setSelectedRole(roleId)
  }

  const handleContinue = async () => {
    if (!selectedRole) return

    setIsLoading(true)

    // Simulate role assignment process
    await new Promise((resolve) => setTimeout(resolve, 1500))

    // Store role in localStorage or send to backend
    localStorage.setItem("navik-user-role", selectedRole)

    // Redirect to dashboard
    router.push("/dashboard")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-cyan-500/20 to-transparent animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-blue-500/30 to-transparent animate-pulse delay-500"></div>
        <div className="absolute top-20 right-20 w-64 h-64 bg-cyan-400/10 rounded-full blur-3xl animate-pulse neon-glow-cyan"></div>
        <div className="absolute bottom-40 left-32 w-48 h-48 bg-blue-400/15 rounded-full blur-3xl animate-pulse delay-1000 neon-glow-blue"></div>
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className={`absolute rounded-full animate-float-neon ${
              i % 3 === 0
                ? "w-1 h-1 bg-cyan-400/60 neon-glow-cyan-small"
                : i % 3 === 1
                  ? "w-2 h-2 bg-blue-400/50 neon-glow-blue-small"
                  : "w-1.5 h-1.5 bg-teal-400/55 neon-glow-teal-small"
            }`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${4 + Math.random() * 6}s`,
            }}
          />
        ))}
      </div>

      <div className="w-full max-w-4xl relative z-10">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in-up">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-all duration-300 mb-6 neon-glow-text"
          >
            <Shield className="w-8 h-8 animate-pulse" />
            <span className="text-2xl font-bold">Navik</span>
          </Link>
          <h1 className="text-4xl font-bold text-white mb-4 neon-glow-text">{t("selectRole")}</h1>
          <p className="text-xl text-cyan-200">{t("roleDescription")}</p>
        </div>

        {/* Role Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {roles.map((role, index) => {
            const Icon = role.icon
            const isSelected = selectedRole === role.id

            return (
              <Card
                key={role.id}
                className={`cursor-pointer transition-all duration-300 transform hover:scale-105 animate-fade-in-up backdrop-blur-xl border-2 ${
                  isSelected
                    ? `bg-${role.color}-500/20 border-${role.color}-400 neon-border-selected`
                    : `bg-slate-800/80 border-${role.color}-500/30 hover:border-${role.color}-400/60 neon-border`
                }`}
                style={{ animationDelay: `${index * 0.2}s` }}
                onClick={() => handleRoleSelect(role.id)}
              >
                <CardHeader className="text-center pb-4">
                  <div
                    className={`mx-auto w-16 h-16 rounded-full bg-${role.color}-500/20 flex items-center justify-center mb-4 transition-all duration-300 ${
                      isSelected ? "scale-110 neon-glow-icon" : ""
                    }`}
                  >
                    <Icon className={`w-8 h-8 text-${role.color}-400`} />
                  </div>
                  <CardTitle className="text-xl text-white">{role.title}</CardTitle>
                  <CardDescription className="text-cyan-200">{role.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {role.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center gap-2 text-sm text-cyan-200">
                        <div className={`w-1.5 h-1.5 rounded-full bg-${role.color}-400`}></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  {isSelected && (
                    <div className="mt-4 p-2 bg-cyan-500/10 rounded-lg border border-cyan-400/30 animate-fade-in">
                      <p className="text-xs text-cyan-300 text-center">Selected Role</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Continue Button */}
        <div className="text-center animate-fade-in-up delay-600">
          <Button
            onClick={handleContinue}
            disabled={!selectedRole || isLoading}
            className="px-8 py-3 h-12 bg-cyan-600 hover:bg-cyan-500 text-white font-medium transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed neon-button-cyan group"
          >
            {isLoading ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Setting up your account...
              </div>
            ) : (
              <div className="flex items-center gap-2">
                {t("continueBtn")}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            )}
          </Button>
        </div>
      </div>

      <style jsx>{`
        @keyframes float-neon {
          0%, 100% { 
            transform: translateY(0px) rotate(0deg) scale(1); 
            opacity: 0.6;
          }
          50% { 
            transform: translateY(-30px) rotate(180deg) scale(1.2); 
            opacity: 1;
          }
        }
        
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-float-neon {
          animation: float-neon 8s ease-in-out infinite;
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out forwards;
        }
        
        .neon-glow-cyan {
          box-shadow: 0 0 20px rgba(34, 211, 238, 0.3), 0 0 40px rgba(34, 211, 238, 0.2);
        }
        
        .neon-glow-blue {
          box-shadow: 0 0 20px rgba(59, 130, 246, 0.3), 0 0 40px rgba(59, 130, 246, 0.2);
        }
        
        .neon-glow-cyan-small {
          box-shadow: 0 0 10px rgba(34, 211, 238, 0.6), 0 0 20px rgba(34, 211, 238, 0.4);
        }
        
        .neon-glow-blue-small {
          box-shadow: 0 0 10px rgba(59, 130, 246, 0.6), 0 0 20px rgba(59, 130, 246, 0.4);
        }
        
        .neon-glow-teal-small {
          box-shadow: 0 0 10px rgba(20, 184, 166, 0.6), 0 0 20px rgba(20, 184, 166, 0.4);
        }
        
        .neon-glow-text {
          text-shadow: 0 0 10px rgba(34, 211, 238, 0.5), 0 0 20px rgba(34, 211, 238, 0.3);
        }
        
        .neon-border {
          box-shadow: 0 0 20px rgba(34, 211, 238, 0.2), inset 0 0 20px rgba(34, 211, 238, 0.1);
        }
        
        .neon-border-selected {
          box-shadow: 0 0 30px rgba(34, 211, 238, 0.4), inset 0 0 30px rgba(34, 211, 238, 0.2);
        }
        
        .neon-glow-icon {
          filter: drop-shadow(0 0 15px rgba(34, 211, 238, 0.6));
        }
        
        .neon-button-cyan {
          box-shadow: 0 0 15px rgba(34, 211, 238, 0.3);
        }
        
        .neon-button-cyan:hover {
          box-shadow: 0 0 25px rgba(34, 211, 238, 0.5);
        }
        
        .delay-600 { animation-delay: 0.6s; }
      `}</style>
    </div>
  )
}
