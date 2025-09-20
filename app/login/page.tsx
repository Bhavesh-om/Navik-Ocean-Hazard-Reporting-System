"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Eye, EyeOff, Shield, Twitter, Mail, Lock, ArrowRight, Waves } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  })
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate login process
    await new Promise((resolve) => setTimeout(resolve, 2000))

    router.push("/dashboard")
  }

  const handleSocialLogin = (provider: string) => {
    console.log(`[v0] Social login with ${provider}`)
    // Handle social login logic here
    router.push("/dashboard")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        {/* Neon ocean waves */}
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-cyan-500/20 to-transparent animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-blue-500/30 to-transparent animate-pulse delay-500"></div>

        {/* Neon glowing orbs */}
        <div className="absolute top-20 left-20 w-64 h-64 bg-cyan-400/10 rounded-full blur-3xl animate-pulse neon-glow-cyan"></div>
        <div className="absolute top-40 right-32 w-48 h-48 bg-blue-400/15 rounded-full blur-3xl animate-pulse delay-1000 neon-glow-blue"></div>
        <div className="absolute bottom-32 left-1/3 w-56 h-56 bg-teal-400/12 rounded-full blur-3xl animate-pulse delay-2000 neon-glow-teal"></div>

        {/* Animated neon grid */}
        <div className="absolute inset-0 opacity-10">
          <div className="grid grid-cols-12 grid-rows-12 h-full w-full">
            {[...Array(144)].map((_, i) => (
              <div
                key={i}
                className="border border-cyan-400/20 animate-pulse"
                style={{
                  animationDelay: `${Math.random() * 3}s`,
                  animationDuration: `${2 + Math.random() * 2}s`,
                }}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(30)].map((_, i) => (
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
          <h1 className="text-3xl font-bold text-white mb-2 neon-glow-text">Welcome Back</h1>
          <p className="text-cyan-200">Sign in to access your Navik dashboard</p>
        </div>

        <Card className="backdrop-blur-xl bg-slate-800/80 border-cyan-500/30 shadow-2xl animate-fade-in-up delay-200 neon-border">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl text-center text-white flex items-center justify-center gap-2">
              <Waves className="w-6 h-6 text-cyan-400 animate-pulse" />
              Sign In
            </CardTitle>
            <CardDescription className="text-center text-cyan-200">Enter your credentials to continue</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-3">
              <Button
                variant="outline"
                className="w-full h-12 text-left justify-start gap-3 bg-slate-700/50 border-cyan-500/30 text-white hover:bg-slate-600/50 hover:border-cyan-400/50 transition-all duration-300 transform hover:scale-[1.02] group neon-button"
                onClick={() => handleSocialLogin("google")}
              >
                <div className="w-5 h-5 bg-red-500 rounded-sm flex items-center justify-center group-hover:rotate-12 transition-transform neon-glow-red">
                  <Mail className="w-3 h-3 text-white" />
                </div>
                Continue with Google
              </Button>

              <Button
                variant="outline"
                className="w-full h-12 text-left justify-start gap-3 bg-slate-700/50 border-cyan-500/30 text-white hover:bg-slate-600/50 hover:border-cyan-400/50 transition-all duration-300 transform hover:scale-[1.02] group neon-button"
                onClick={() => handleSocialLogin("twitter")}
              >
                <div className="w-5 h-5 bg-blue-500 rounded-sm flex items-center justify-center group-hover:rotate-12 transition-transform neon-glow-blue">
                  <Twitter className="w-3 h-3 text-white" />
                </div>
                Continue with Twitter
              </Button>
            </div>

            <div className="relative">
              <Separator className="bg-cyan-500/30" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="bg-slate-800 px-2 text-sm text-cyan-200">or sign in with email</span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Email Field */}
              <div className="space-y-2 animate-slide-in-left delay-300">
                <Label htmlFor="email" className="text-sm font-medium text-cyan-200">
                  Email Address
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
                    className="pl-10 h-12 bg-slate-700/50 border-cyan-500/30 text-white placeholder-cyan-300/50 focus:border-cyan-400 focus:ring-cyan-400/50 transition-all duration-300 neon-input"
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="space-y-2 animate-slide-in-left delay-400">
                <Label htmlFor="password" className="text-sm font-medium text-cyan-200">
                  Password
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
                    className="pl-10 pr-10 h-12 bg-slate-700/50 border-cyan-500/30 text-white placeholder-cyan-300/50 focus:border-cyan-400 focus:ring-cyan-400/50 transition-all duration-300 neon-input"
                    placeholder="Enter your password"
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

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full h-12 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-medium transition-all duration-300 transform hover:scale-[1.02] animate-slide-in-up delay-500 group neon-button-primary"
              >
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Signing In...
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    Sign In
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                )}
              </Button>
            </form>

            <div className="text-center animate-fade-in delay-600">
              <p className="text-sm text-cyan-200">
                Don't have an account?{" "}
                <Link
                  href="/register"
                  className="text-cyan-400 hover:text-cyan-300 font-medium transition-colors neon-glow-text-small"
                >
                  Create one here
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>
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
        
        @keyframes slide-in-up {
          from {
            opacity: 0;
            transform: translateY(20px);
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
        
        .animate-slide-in-left {
          animation: slide-in-left 0.6s ease-out forwards;
        }
        
        .animate-slide-in-up {
          animation: slide-in-up 0.6s ease-out forwards;
        }
        
        .animate-fade-in {
          animation: fade-in-up 0.8s ease-out forwards;
        }
        
        /* Neon glow effects */
        .neon-glow-cyan {
          box-shadow: 0 0 20px rgba(34, 211, 238, 0.3), 0 0 40px rgba(34, 211, 238, 0.2);
        }
        
        .neon-glow-blue {
          box-shadow: 0 0 20px rgba(59, 130, 246, 0.3), 0 0 40px rgba(59, 130, 246, 0.2);
        }
        
        .neon-glow-teal {
          box-shadow: 0 0 20px rgba(20, 184, 166, 0.3), 0 0 40px rgba(20, 184, 166, 0.2);
        }
        
        .neon-glow-red {
          box-shadow: 0 0 10px rgba(239, 68, 68, 0.4);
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
        
        .neon-glow-text-small {
          text-shadow: 0 0 5px rgba(34, 211, 238, 0.5);
        }
        
        .neon-border {
          box-shadow: 0 0 20px rgba(34, 211, 238, 0.2), inset 0 0 20px rgba(34, 211, 238, 0.1);
        }
        
        .neon-button {
          box-shadow: 0 0 10px rgba(34, 211, 238, 0.2);
        }
        
        .neon-button:hover {
          box-shadow: 0 0 20px rgba(34, 211, 238, 0.4), 0 0 30px rgba(34, 211, 238, 0.2);
        }
        
        .neon-button-primary {
          box-shadow: 0 0 20px rgba(34, 211, 238, 0.3), 0 0 40px rgba(59, 130, 246, 0.2);
        }
        
        .neon-button-primary:hover {
          box-shadow: 0 0 30px rgba(34, 211, 238, 0.5), 0 0 50px rgba(59, 130, 246, 0.3);
        }
        
        .neon-input:focus {
          box-shadow: 0 0 15px rgba(34, 211, 238, 0.3), 0 0 25px rgba(34, 211, 238, 0.1);
        }
        
        .delay-200 { animation-delay: 0.2s; }
        .delay-300 { animation-delay: 0.3s; }
        .delay-400 { animation-delay: 0.4s; }
        .delay-500 { animation-delay: 0.5s; }
        .delay-600 { animation-delay: 0.6s; }
        .delay-1000 { animation-delay: 1s; }
        .delay-2000 { animation-delay: 2s; }
      `}</style>
    </div>
  )
}
