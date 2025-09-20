"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Eye, EyeOff, Shield, Twitter, Mail, Phone, User, Lock, Hash, ArrowRight, MapPin } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useLanguage, statesDivisions } from "@/contexts/language-context"

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    password: "",
    uid: "",
    state: "",
    division: "",
  })
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const { t } = useLanguage()

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
      // Reset division when state changes
      ...(name === "state" && { division: "" }),
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate registration process
    await new Promise((resolve) => setTimeout(resolve, 2000))

    router.push("/role-selection")
  }

  const handleSocialLogin = (provider: string) => {
    console.log(`[v0] Social login with ${provider}`)
    // Handle social login logic here
  }

  const availableDivisions = formData.state ? statesDivisions[formData.state as keyof typeof statesDivisions] || [] : []

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        {/* Neon ocean waves */}
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-cyan-500/20 to-transparent animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-blue-500/30 to-transparent animate-pulse delay-500"></div>

        {/* Neon glowing orbs */}
        <div className="absolute top-20 right-20 w-64 h-64 bg-cyan-400/10 rounded-full blur-3xl animate-pulse neon-glow-cyan"></div>
        <div className="absolute bottom-40 left-32 w-48 h-48 bg-blue-400/15 rounded-full blur-3xl animate-pulse delay-1000 neon-glow-blue"></div>
        <div className="absolute top-1/2 right-1/3 w-56 h-56 bg-teal-400/12 rounded-full blur-3xl animate-pulse delay-2000 neon-glow-teal"></div>
      </div>

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(25)].map((_, i) => (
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

      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-8 animate-fade-in-up">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-all duration-300 mb-4 neon-glow-text"
          >
            <Shield className="w-8 h-8 animate-pulse" />
            <span className="text-2xl font-bold">Navik</span>
          </Link>
          <h1 className="text-3xl font-bold text-white mb-2 neon-glow-text">{t("joinNavik")}</h1>
          <p className="text-cyan-200">{t("createAccount")}</p>
        </div>

        <Card className="backdrop-blur-xl bg-slate-800/80 border-cyan-500/30 shadow-2xl animate-fade-in-up delay-200 neon-border">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl text-center text-white">{t("createAccountBtn")}</CardTitle>
            <CardDescription className="text-center text-cyan-200">Fill in your details to get started</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Social Login Buttons */}
            <div className="space-y-3">
              <Button
                variant="outline"
                className="w-full h-12 text-left justify-start gap-3 hover:bg-red-50 hover:border-red-200 transition-all duration-300 transform hover:scale-[1.02] group bg-transparent"
                onClick={() => handleSocialLogin("google")}
              >
                <div className="w-5 h-5 bg-red-500 rounded-sm flex items-center justify-center group-hover:rotate-12 transition-transform">
                  <Mail className="w-3 h-3 text-white" />
                </div>
                Continue with Google
              </Button>

              <Button
                variant="outline"
                className="w-full h-12 text-left justify-start gap-3 hover:bg-blue-50 hover:border-blue-200 transition-all duration-300 transform hover:scale-[1.02] group bg-transparent"
                onClick={() => handleSocialLogin("twitter")}
              >
                <div className="w-5 h-5 bg-blue-500 rounded-sm flex items-center justify-center group-hover:rotate-12 transition-transform">
                  <Twitter className="w-3 h-3 text-white" />
                </div>
                Continue with Twitter
              </Button>
            </div>

            <div className="relative">
              <Separator />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="bg-slate-800 px-2 text-sm text-cyan-200">or register with email</span>
              </div>
            </div>

            {/* Registration Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name Field */}
              <div className="space-y-2 animate-slide-in-left delay-300">
                <Label htmlFor="name" className="text-sm font-medium text-cyan-200">
                  {t("fullName")}
                </Label>
                <div className="relative group">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-cyan-400 group-focus-within:text-cyan-300 transition-colors" />
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="pl-10 h-12 bg-slate-700/50 border-cyan-500/30 text-white focus:border-cyan-400 focus:ring-cyan-400 transition-all duration-300"
                    placeholder="Enter your full name"
                  />
                </div>
              </div>

              {/* Email Field */}
              <div className="space-y-2 animate-slide-in-left delay-400">
                <Label htmlFor="email" className="text-sm font-medium text-cyan-200">
                  {t("emailAddress")}
                </Label>
                <div className="relative group">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-cyan-400 group-focus-within:text-cyan-300 transition-colors" />
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="pl-10 h-12 bg-slate-700/50 border-cyan-500/30 text-white focus:border-cyan-400 focus:ring-cyan-400 transition-all duration-300"
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              {/* Mobile Number Field */}
              <div className="space-y-2 animate-slide-in-left delay-500">
                <Label htmlFor="mobile" className="text-sm font-medium text-cyan-200">
                  {t("mobileNumber")}
                </Label>
                <div className="relative group">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-cyan-400 group-focus-within:text-cyan-300 transition-colors" />
                  <Input
                    id="mobile"
                    name="mobile"
                    type="tel"
                    required
                    value={formData.mobile}
                    onChange={handleInputChange}
                    className="pl-10 h-12 bg-slate-700/50 border-cyan-500/30 text-white focus:border-cyan-400 focus:ring-cyan-400 transition-all duration-300"
                    placeholder="Enter your mobile number"
                  />
                </div>
              </div>

              {/* State Selection */}
              <div className="space-y-2 animate-slide-in-left delay-600">
                <Label htmlFor="state" className="text-sm font-medium text-cyan-200">
                  {t("selectState")}
                </Label>
                <div className="relative group">
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-cyan-400 z-10" />
                  <Select value={formData.state} onValueChange={(value) => handleSelectChange("state", value)}>
                    <SelectTrigger className="pl-10 h-12 bg-slate-700/50 border-cyan-500/30 text-white focus:border-cyan-400 focus:ring-cyan-400">
                      <SelectValue placeholder="Choose your state" />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-800 border-cyan-500/30">
                      {Object.entries(statesDivisions).map(([key, _]) => (
                        <SelectItem key={key} value={key} className="text-white hover:bg-cyan-500/20">
                          {t(`states.${key}`)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Division Selection based on State */}
              {formData.state && (
                <div className="space-y-2 animate-slide-in-left delay-700">
                  <Label htmlFor="division" className="text-sm font-medium text-cyan-200">
                    {t("selectDivision")}
                  </Label>
                  <div className="relative group">
                    <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-cyan-400 z-10" />
                    <Select value={formData.division} onValueChange={(value) => handleSelectChange("division", value)}>
                      <SelectTrigger className="pl-10 h-12 bg-slate-700/50 border-cyan-500/30 text-white focus:border-cyan-400 focus:ring-cyan-400">
                        <SelectValue placeholder="Choose your division" />
                      </SelectTrigger>
                      <SelectContent className="bg-slate-800 border-cyan-500/30">
                        {availableDivisions.map((division) => (
                          <SelectItem key={division} value={division} className="text-white hover:bg-cyan-500/20">
                            {division}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}

              {/* UID Field */}
              <div className="space-y-2 animate-slide-in-left delay-800">
                <Label htmlFor="uid" className="text-sm font-medium text-cyan-200">
                  Unique ID (Optional)
                </Label>
                <div className="relative group">
                  <Hash className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-cyan-400 group-focus-within:text-cyan-300 transition-colors" />
                  <Input
                    id="uid"
                    name="uid"
                    type="text"
                    value={formData.uid}
                    onChange={handleInputChange}
                    className="pl-10 h-12 bg-slate-700/50 border-cyan-500/30 text-white focus:border-cyan-400 focus:ring-cyan-400 transition-all duration-300"
                    placeholder="Enter unique identifier"
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="space-y-2 animate-slide-in-left delay-900">
                <Label htmlFor="password" className="text-sm font-medium text-cyan-200">
                  {t("password")}
                </Label>
                <div className="relative group">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-cyan-400 group-focus-within:text-cyan-300 transition-colors" />
                  <Input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    required
                    value={formData.password}
                    onChange={handleInputChange}
                    className="pl-10 pr-10 h-12 bg-slate-700/50 border-cyan-500/30 text-white focus:border-cyan-400 focus:ring-cyan-400 transition-all duration-300"
                    placeholder="Create a strong password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-cyan-400 hover:text-cyan-300 transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={isLoading}
                className="w-full h-12 bg-cyan-600 hover:bg-cyan-500 text-white font-medium transition-all duration-300 transform hover:scale-[1.02] animate-slide-in-up delay-1000 group neon-button-cyan"
              >
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Creating Account...
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    {t("createAccountBtn")}
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                )}
              </Button>
            </form>

            {/* Login Link */}
            <div className="text-center animate-fade-in delay-1200">
              <p className="text-sm text-cyan-200">
                {t("alreadyHaveAccount")}{" "}
                <Link href="/login" className="text-cyan-400 hover:text-cyan-300 font-medium transition-colors">
                  {t("signInHere")}
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        
        @keyframes spin-slow {
          from { transform: translate(-50%, -50%) rotate(0deg); }
          to { transform: translate(-50%, -50%) rotate(360deg); }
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
        
        @keyframes slide-in-left {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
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
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out forwards;
        }
        
        .animate-slide-in-left {
          animation: slide-in-left 0.6s ease-out forwards;
        }
        
        .animate-float-neon {
          animation: float-neon 8s ease-in-out infinite;
        }
        
        .neon-glow-cyan {
          box-shadow: 0 0 20px rgba(34, 211, 238, 0.3), 0 0 40px rgba(34, 211, 238, 0.2);
        }
        
        .neon-glow-blue {
          box-shadow: 0 0 20px rgba(59, 130, 246, 0.3), 0 0 40px rgba(59, 130, 246, 0.2);
        }
        
        .neon-glow-teal {
          box-shadow: 0 0 20px rgba(20, 184, 166, 0.3), 0 0 40px rgba(20, 184, 166, 0.2);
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
        
        .delay-200 { animation-delay: 0.2s; }
        .delay-300 { animation-delay: 0.3s; }
        .delay-400 { animation-delay: 0.4s; }
        .delay-500 { animation-delay: 0.5s; }
        .delay-600 { animation-delay: 0.6s; }
        .delay-700 { animation-delay: 0.7s; }
        .delay-800 { animation-delay: 0.8s; }
        .delay-900 { animation-delay: 0.9s; }
        .delay-1000 { animation-delay: 1s; }
        .delay-1200 { animation-delay: 1.2s; }
      `}</style>
    </div>
  )
}
