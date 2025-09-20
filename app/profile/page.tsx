"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Shield,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Award,
  AlertTriangle,
  CheckCircle,
  Clock,
  Camera,
  Edit3,
  Save,
  X,
} from "lucide-react"
import Link from "next/link"

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false)
  const [profileData, setProfileData] = useState({
    name: "Arjun Sharma",
    email: "arjun.sharma@email.com",
    phone: "+91 98765 43210",
    location: "Mumbai, Maharashtra",
    joinDate: "March 2024",
    bio: "Marine safety enthusiast and coastal community advocate. Passionate about keeping India's oceans safe for everyone.",
  })

  const [editData, setEditData] = useState(profileData)

  const handleSave = () => {
    setProfileData(editData)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setEditData(profileData)
    setIsEditing(false)
  }

  const stats = [
    { label: "Reports Submitted", value: "23", icon: AlertTriangle, color: "text-orange-400" },
    { label: "Verified Reports", value: "19", icon: CheckCircle, color: "text-green-400" },
    { label: "Community Points", value: "1,247", icon: Award, color: "text-yellow-400" },
    { label: "Days Active", value: "89", icon: Clock, color: "text-blue-400" },
  ]

  const recentReports = [
    { id: 1, type: "Rip Current", location: "Juhu Beach", status: "Verified", date: "2 days ago" },
    { id: 2, type: "Marine Debris", location: "Gateway of India", status: "Under Review", date: "5 days ago" },
    { id: 3, type: "Dangerous Waves", location: "Versova Beach", status: "Verified", date: "1 week ago" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-cyan-500/10 to-transparent"></div>
        <div className="absolute top-20 right-20 w-80 h-80 bg-cyan-400/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-40 left-32 w-64 h-64 bg-blue-400/8 rounded-full blur-3xl"></div>
      </div>

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(10)].map((_, i) => (
          <div
            key={i}
            className={`absolute rounded-full animate-float-neon ${
              i % 3 === 0
                ? "w-1 h-1 bg-cyan-400/30"
                : i % 3 === 1
                  ? "w-2 h-2 bg-blue-400/25"
                  : "w-1.5 h-1.5 bg-teal-400/28"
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

      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-all duration-300"
          >
            <Shield className="w-8 h-8" />
            <span className="text-2xl font-bold">Navik</span>
          </Link>
          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={() => setIsEditing(!isEditing)}
              className="bg-transparent border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-slate-900"
            >
              {isEditing ? <X className="w-4 h-4 mr-2" /> : <Edit3 className="w-4 h-4 mr-2" />}
              {isEditing ? "Cancel" : "Edit Profile"}
            </Button>
            {isEditing && (
              <Button onClick={handleSave} className="bg-cyan-600 hover:bg-cyan-500 text-white">
                <Save className="w-4 h-4 mr-2" />
                Save Changes
              </Button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Card */}
          <div className="lg:col-span-1">
            <Card className="backdrop-blur-xl bg-slate-800/80 border-cyan-500/30 shadow-2xl">
              <CardHeader className="text-center">
                <div className="relative mx-auto mb-4">
                  <Avatar className="w-32 h-32 border-4 border-cyan-400/50">
                    <AvatarImage src="/professional-ocean-safety-expert.jpg" />
                    <AvatarFallback className="text-2xl bg-cyan-600 text-white">
                      {profileData.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <Button
                    size="sm"
                    className="absolute bottom-0 right-0 rounded-full w-10 h-10 p-0 bg-cyan-600 hover:bg-cyan-500"
                  >
                    <Camera className="w-4 h-4" />
                  </Button>
                </div>

                {isEditing ? (
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="name" className="text-cyan-200">
                        Name
                      </Label>
                      <Input
                        id="name"
                        value={editData.name}
                        onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                        className="bg-slate-700/50 border-cyan-500/30 text-white"
                      />
                    </div>
                    <div>
                      <Label htmlFor="bio" className="text-cyan-200">
                        Bio
                      </Label>
                      <Input
                        id="bio"
                        value={editData.bio}
                        onChange={(e) => setEditData({ ...editData, bio: e.target.value })}
                        className="bg-slate-700/50 border-cyan-500/30 text-white"
                      />
                    </div>
                  </div>
                ) : (
                  <>
                    <CardTitle className="text-2xl text-white">{profileData.name}</CardTitle>
                    <CardDescription className="text-cyan-200">{profileData.bio}</CardDescription>
                  </>
                )}
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="flex items-center gap-3 text-cyan-200">
                  <Mail className="w-4 h-4 text-cyan-400" />
                  {isEditing ? (
                    <Input
                      value={editData.email}
                      onChange={(e) => setEditData({ ...editData, email: e.target.value })}
                      className="bg-slate-700/50 border-cyan-500/30 text-white text-sm"
                    />
                  ) : (
                    <span>{profileData.email}</span>
                  )}
                </div>

                <div className="flex items-center gap-3 text-cyan-200">
                  <Phone className="w-4 h-4 text-cyan-400" />
                  {isEditing ? (
                    <Input
                      value={editData.phone}
                      onChange={(e) => setEditData({ ...editData, phone: e.target.value })}
                      className="bg-slate-700/50 border-cyan-500/30 text-white text-sm"
                    />
                  ) : (
                    <span>{profileData.phone}</span>
                  )}
                </div>

                <div className="flex items-center gap-3 text-cyan-200">
                  <MapPin className="w-4 h-4 text-cyan-400" />
                  {isEditing ? (
                    <Input
                      value={editData.location}
                      onChange={(e) => setEditData({ ...editData, location: e.target.value })}
                      className="bg-slate-700/50 border-cyan-500/30 text-white text-sm"
                    />
                  ) : (
                    <span>{profileData.location}</span>
                  )}
                </div>

                <div className="flex items-center gap-3 text-cyan-200">
                  <Calendar className="w-4 h-4 text-cyan-400" />
                  <span>Joined {profileData.joinDate}</span>
                </div>

                <Badge className="w-full justify-center bg-cyan-600/20 text-cyan-300 border-cyan-500/30">
                  Verified Reporter
                </Badge>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {stats.map((stat, index) => (
                <Card
                  key={index}
                  className="backdrop-blur-xl bg-slate-800/80 border-cyan-500/30 shadow-2xl hover:scale-105 transition-transform duration-300"
                >
                  <CardContent className="p-6 text-center">
                    <stat.icon className={`w-8 h-8 mx-auto mb-2 ${stat.color}`} />
                    <div className="text-2xl font-bold text-white">{stat.value}</div>
                    <div className="text-sm text-cyan-200">{stat.label}</div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Tabs */}
            <Card className="backdrop-blur-xl bg-slate-800/80 border-cyan-500/30 shadow-2xl">
              <Tabs defaultValue="reports" className="w-full">
                <TabsList className="grid w-full grid-cols-3 bg-slate-700/50">
                  <TabsTrigger
                    value="reports"
                    className="data-[state=active]:bg-cyan-600 data-[state=active]:text-white"
                  >
                    Recent Reports
                  </TabsTrigger>
                  <TabsTrigger
                    value="achievements"
                    className="data-[state=active]:bg-cyan-600 data-[state=active]:text-white"
                  >
                    Achievements
                  </TabsTrigger>
                  <TabsTrigger
                    value="settings"
                    className="data-[state=active]:bg-cyan-600 data-[state=active]:text-white"
                  >
                    Settings
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="reports" className="p-6">
                  <div className="space-y-4">
                    {recentReports.map((report) => (
                      <div
                        key={report.id}
                        className="flex items-center justify-between p-4 bg-slate-700/30 rounded-lg border border-cyan-500/20 hover:border-cyan-500/40 transition-colors"
                      >
                        <div>
                          <h4 className="font-semibold text-white">{report.type}</h4>
                          <p className="text-sm text-cyan-200">{report.location}</p>
                        </div>
                        <div className="text-right">
                          <Badge
                            variant={report.status === "Verified" ? "default" : "secondary"}
                            className={
                              report.status === "Verified"
                                ? "bg-green-600/20 text-green-300 border-green-500/30"
                                : "bg-yellow-600/20 text-yellow-300 border-yellow-500/30"
                            }
                          >
                            {report.status}
                          </Badge>
                          <p className="text-sm text-cyan-300 mt-1">{report.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="achievements" className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 bg-slate-700/30 rounded-lg border border-cyan-500/20">
                      <Award className="w-8 h-8 text-yellow-400 mb-2" />
                      <h4 className="font-semibold text-white">First Reporter</h4>
                      <p className="text-sm text-cyan-200">Submitted your first hazard report</p>
                    </div>
                    <div className="p-4 bg-slate-700/30 rounded-lg border border-cyan-500/20">
                      <CheckCircle className="w-8 h-8 text-green-400 mb-2" />
                      <h4 className="font-semibold text-white">Verified Reporter</h4>
                      <p className="text-sm text-cyan-200">10+ verified reports</p>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="settings" className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold text-white">Email Notifications</h4>
                        <p className="text-sm text-cyan-200">Receive updates about your reports</p>
                      </div>
                      <Button variant="outline" size="sm" className="bg-transparent border-cyan-400 text-cyan-400">
                        Enabled
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold text-white">SMS Alerts</h4>
                        <p className="text-sm text-cyan-200">Get emergency alerts via SMS</p>
                      </div>
                      <Button variant="outline" size="sm" className="bg-transparent border-cyan-400 text-cyan-400">
                        Enabled
                      </Button>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </Card>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float-neon {
          0%, 100% { 
            transform: translateY(0px) rotate(0deg) scale(1); 
            opacity: 0.3;
          }
          50% { 
            transform: translateY(-30px) rotate(180deg) scale(1.1); 
            opacity: 0.6;
          }
        }
        
        .animate-float-neon {
          animation: float-neon 8s ease-in-out infinite;
        }
      `}</style>
    </div>
  )
}
