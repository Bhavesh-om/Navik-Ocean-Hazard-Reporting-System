"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, MapPin, Camera, Waves, Wind, Shield, Upload, CheckCircle, ArrowRight } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useLanguage } from "@/contexts/language-context"

export default function ReportPage() {
  const [formData, setFormData] = useState({
    hazardType: "",
    location: "",
    state: "",
    description: "",
    severity: "",
    coordinates: "",
    contactInfo: "",
    images: [] as File[],
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const router = useRouter()
  const { t } = useLanguage()

  const hazardTypes = [
    { value: "rip-current", label: t("ripCurrent") || "Rip Current", icon: Waves, color: "text-blue-400" },
    { value: "dangerous-waves", label: t("dangerousWaves") || "Dangerous Waves", icon: Waves, color: "text-cyan-400" },
    {
      value: "marine-debris",
      label: t("marineDebris") || "Marine Debris",
      icon: AlertTriangle,
      color: "text-yellow-400",
    },
    { value: "oil-spill", label: t("oilSpill") || "Oil Spill", icon: AlertTriangle, color: "text-red-400" },
    {
      value: "toxic-algae",
      label: t("toxicAlgae") || "Toxic Algae Bloom",
      icon: AlertTriangle,
      color: "text-green-400",
    },
    { value: "extreme-weather", label: t("extremeWeather") || "Extreme Weather", icon: Wind, color: "text-purple-400" },
    { value: "other", label: t("other") || "Other", icon: AlertTriangle, color: "text-gray-400" },
  ]

  const indianStates = [
    "Andhra Pradesh",
    "Goa",
    "Gujarat",
    "Karnataka",
    "Kerala",
    "Maharashtra",
    "Odisha",
    "Tamil Nadu",
    "West Bengal",
    "Puducherry",
  ]

  const severityLevels = [
    { value: "low", label: t("low") || "Low", color: "bg-green-500/20 text-green-400 border-green-500/30" },
    { value: "medium", label: t("medium") || "Medium", color: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30" },
    { value: "high", label: t("high") || "High", color: "bg-orange-500/20 text-orange-400 border-orange-500/30" },
    { value: "critical", label: t("critical") || "Critical", color: "bg-red-500/20 text-red-400 border-red-500/30" },
  ]

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFormData((prev) => ({ ...prev, images: Array.from(e.target.files || []) }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 2000))

    setIsSubmitted(true)
    setIsSubmitting(false)

    // Redirect to dashboard after 3 seconds
    setTimeout(() => {
      router.push("/dashboard")
    }, 3000)
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center p-4 relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-cyan-500/20 to-transparent animate-pulse"></div>
          <div className="absolute top-20 right-20 w-64 h-64 bg-cyan-400/10 rounded-full blur-3xl animate-pulse neon-glow-cyan"></div>
        </div>

        <Card className="max-w-md w-full backdrop-blur-xl bg-slate-800/80 border-cyan-500/30 shadow-2xl animate-fade-in-up neon-border text-center">
          <CardHeader>
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <CardTitle className="text-2xl text-white">{t("reportSubmitted") || "Report Submitted!"}</CardTitle>
            <CardDescription className="text-cyan-200">
              {t("reportSubmittedDesc") || "Thank you for helping keep our oceans safe"}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-cyan-100">
              {t("reportProcessing") ||
                "Your report is being processed and will be reviewed by our marine safety team."}
            </p>
            <div className="flex gap-3 justify-center">
              <Button asChild className="bg-cyan-600 hover:bg-cyan-500">
                <Link href="/dashboard">
                  <ArrowRight className="w-4 h-4 mr-2" />
                  {t("goToDashboard") || "Go to Dashboard"}
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 pt-20 relative overflow-hidden">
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

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in-up">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-all duration-300 mb-6 neon-glow-text"
          >
            <Shield className="w-8 h-8 animate-pulse" />
            <span className="text-2xl font-bold">Navik</span>
          </Link>
          <h1 className="text-4xl font-bold text-white mb-4 neon-glow-text">
            {t("reportHazard") || "Report Ocean Hazard"}
          </h1>
          <p className="text-xl text-cyan-200 max-w-3xl mx-auto">
            {t("reportHazardDesc") ||
              "Help protect India's coastal communities by reporting marine hazards and safety concerns"}
          </p>
        </div>

        <Card className="backdrop-blur-xl bg-slate-800/80 border-cyan-500/30 shadow-2xl animate-fade-in-up delay-200 neon-border">
          <CardHeader>
            <CardTitle className="text-2xl text-white flex items-center gap-2">
              <AlertTriangle className="w-6 h-6 text-cyan-400" />
              {t("hazardDetails") || "Hazard Details"}
            </CardTitle>
            <CardDescription className="text-cyan-200">
              {t("provideDetails") || "Please provide as much detail as possible to help our response team"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Hazard Type */}
              <div className="space-y-2">
                <Label className="text-cyan-200">{t("hazardType") || "Type of Hazard"}</Label>
                <Select onValueChange={(value) => handleInputChange("hazardType", value)}>
                  <SelectTrigger className="bg-slate-700/50 border-cyan-500/30 text-white">
                    <SelectValue placeholder={t("selectHazardType") || "Select hazard type"} />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-800 border-cyan-500/30">
                    {hazardTypes.map((type) => (
                      <SelectItem key={type.value} value={type.value} className="text-white hover:bg-slate-700">
                        <div className="flex items-center gap-2">
                          <type.icon className={`w-4 h-4 ${type.color}`} />
                          {type.label}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Location and State */}
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-cyan-200">{t("location") || "Location"}</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-cyan-400" />
                    <Input
                      placeholder={t("enterLocation") || "Enter specific location"}
                      value={formData.location}
                      onChange={(e) => handleInputChange("location", e.target.value)}
                      className="pl-10 bg-slate-700/50 border-cyan-500/30 text-white placeholder-cyan-300/50"
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-cyan-200">{t("state") || "Coastal State"}</Label>
                  <Select onValueChange={(value) => handleInputChange("state", value)}>
                    <SelectTrigger className="bg-slate-700/50 border-cyan-500/30 text-white">
                      <SelectValue placeholder={t("selectState") || "Select state"} />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-800 border-cyan-500/30">
                      {indianStates.map((state) => (
                        <SelectItem key={state} value={state} className="text-white hover:bg-slate-700">
                          {state}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Severity Level */}
              <div className="space-y-2">
                <Label className="text-cyan-200">{t("severity") || "Severity Level"}</Label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {severityLevels.map((level) => (
                    <button
                      key={level.value}
                      type="button"
                      onClick={() => handleInputChange("severity", level.value)}
                      className={`p-3 rounded-lg border transition-all duration-300 hover:scale-105 ${
                        formData.severity === level.value
                          ? `${level.color} border-current`
                          : "bg-slate-700/30 border-cyan-500/20 text-cyan-200 hover:border-cyan-400/40"
                      }`}
                    >
                      <div className="text-center">
                        <AlertTriangle className="w-5 h-5 mx-auto mb-1" />
                        <div className="text-sm font-medium">{level.label}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Description */}
              <div className="space-y-2">
                <Label className="text-cyan-200">{t("description") || "Description"}</Label>
                <Textarea
                  placeholder={t("describeHazard") || "Describe the hazard in detail..."}
                  value={formData.description}
                  onChange={(e) => handleInputChange("description", e.target.value)}
                  className="bg-slate-700/50 border-cyan-500/30 text-white placeholder-cyan-300/50 min-h-[100px]"
                  required
                />
              </div>

              {/* Coordinates */}
              <div className="space-y-2">
                <Label className="text-cyan-200">{t("coordinates") || "GPS Coordinates (Optional)"}</Label>
                <Input
                  placeholder={t("enterCoordinates") || "e.g., 19.0760, 72.8777"}
                  value={formData.coordinates}
                  onChange={(e) => handleInputChange("coordinates", e.target.value)}
                  className="bg-slate-700/50 border-cyan-500/30 text-white placeholder-cyan-300/50"
                />
              </div>

              {/* Contact Info */}
              <div className="space-y-2">
                <Label className="text-cyan-200">{t("contactInfo") || "Contact Information"}</Label>
                <Input
                  placeholder={t("enterContact") || "Phone number or email for follow-up"}
                  value={formData.contactInfo}
                  onChange={(e) => handleInputChange("contactInfo", e.target.value)}
                  className="bg-slate-700/50 border-cyan-500/30 text-white placeholder-cyan-300/50"
                />
              </div>

              {/* Image Upload */}
              <div className="space-y-2">
                <Label className="text-cyan-200">{t("images") || "Images (Optional)"}</Label>
                <div className="border-2 border-dashed border-cyan-500/30 rounded-lg p-6 text-center hover:border-cyan-400/50 transition-colors">
                  <Upload className="w-8 h-8 text-cyan-400 mx-auto mb-2" />
                  <p className="text-cyan-200 mb-2">{t("uploadImages") || "Upload photos of the hazard"}</p>
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                    id="image-upload"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => document.getElementById("image-upload")?.click()}
                    className="bg-transparent border-cyan-500/30 text-cyan-200 hover:border-cyan-400 hover:text-cyan-300"
                  >
                    <Camera className="w-4 h-4 mr-2" />
                    {t("chooseFiles") || "Choose Files"}
                  </Button>
                  {formData.images.length > 0 && (
                    <div className="mt-3">
                      <Badge className="bg-cyan-500/20 text-cyan-300">
                        {formData.images.length} {t("filesSelected") || "files selected"}
                      </Badge>
                    </div>
                  )}
                </div>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={isSubmitting || !formData.hazardType || !formData.location || !formData.description}
                className="w-full h-12 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-medium transition-all duration-300 transform hover:scale-[1.02] neon-button-primary group"
              >
                {isSubmitting ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    {t("submitting") || "Submitting Report..."}
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4" />
                    {t("submitReport") || "Submit Hazard Report"}
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                )}
              </Button>
            </form>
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
        
        .neon-button-primary {
          box-shadow: 0 0 20px rgba(34, 211, 238, 0.3), 0 0 40px rgba(59, 130, 246, 0.2);
        }
        
        .neon-button-primary:hover {
          box-shadow: 0 0 30px rgba(34, 211, 238, 0.5), 0 0 50px rgba(59, 130, 246, 0.3);
        }
        
        .delay-200 { animation-delay: 0.2s; }
      `}</style>
    </div>
  )
}
