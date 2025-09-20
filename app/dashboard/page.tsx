"use client"

import { useEffect, useState } from "react"
import { Shield, CheckCircle, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

export default function DashboardPage() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => setIsLoading(false), 1500)
    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-ocean-50 via-white to-ocean-100 flex items-center justify-center">
        <div className="text-center animate-pulse">
          <Shield className="w-16 h-16 text-ocean-600 mx-auto mb-4 animate-spin" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Setting up your account...</h2>
          <p className="text-gray-600">Please wait while we prepare your dashboard</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-ocean-50 via-white to-ocean-100 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 text-ocean-600 mb-4">
            <Shield className="w-8 h-8" />
            <span className="text-2xl font-bold">Navik</span>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Welcome to Your Dashboard!</h1>
          <p className="text-gray-600 text-lg">Your account has been successfully created</p>
        </div>

        {/* Success Card */}
        <Card className="backdrop-blur-sm bg-white/80 border-ocean-200/50 shadow-2xl animate-fade-in-up delay-200 mb-8">
          <CardHeader className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <CardTitle className="text-2xl text-green-800">Registration Successful!</CardTitle>
            <CardDescription className="text-lg">You're now part of the Navik community</CardDescription>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <p className="text-gray-600">
              Your account is ready and you can now start reporting ocean hazards to help keep our waters safe.
            </p>
            <div className="flex gap-4 justify-center">
              <Button asChild className="bg-ocean-600 hover:bg-ocean-700">
                <Link href="/">
                  <ArrowRight className="w-4 h-4 mr-2" />
                  Go to Main Site
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/profile">View Profile</Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Next Steps */}
        <div className="grid md:grid-cols-3 gap-6 animate-fade-in-up delay-400">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="text-lg">Report Hazards</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 text-sm">
                Start reporting ocean hazards in your area to help keep everyone safe.
              </p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="text-lg">View Alerts</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 text-sm">
                Stay updated with the latest hazard alerts and safety information.
              </p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="text-lg">Join Community</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 text-sm">
                Connect with other ocean safety enthusiasts and share experiences.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
