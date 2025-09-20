"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MapPin, Camera, Send } from "lucide-react"

export function ReportSection() {
  const [formData, setFormData] = useState({
    hazardType: "",
    location: "",
    description: "",
    severity: "",
    contactInfo: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Report submitted:", formData)
  }

  return (
    <section id="report" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">Report an Ocean Hazard</h2>
          <p className="text-lg text-muted-foreground text-balance">
            Help keep our coastal communities safe by reporting dangerous conditions
          </p>
        </div>

        <Card className="border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-accent" />
              Hazard Report Form
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="hazardType">Hazard Type</Label>
                  <Select
                    value={formData.hazardType}
                    onValueChange={(value) => setFormData({ ...formData, hazardType: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select hazard type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="rip-current">Rip Current</SelectItem>
                      <SelectItem value="high-waves">High Waves</SelectItem>
                      <SelectItem value="marine-debris">Marine Debris</SelectItem>
                      <SelectItem value="dangerous-wildlife">Dangerous Wildlife</SelectItem>
                      <SelectItem value="pollution">Water Pollution</SelectItem>
                      <SelectItem value="weather">Severe Weather</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="severity">Severity Level</Label>
                  <Select
                    value={formData.severity}
                    onValueChange={(value) => setFormData({ ...formData, severity: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select severity" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low - Caution advised</SelectItem>
                      <SelectItem value="moderate">Moderate - Avoid area</SelectItem>
                      <SelectItem value="high">High - Immediate danger</SelectItem>
                      <SelectItem value="critical">Critical - Emergency response needed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  placeholder="Beach name, address, or GPS coordinates"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Provide detailed information about the hazard, including time observed, conditions, and any immediate dangers..."
                  rows={4}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="contact">Contact Information (Optional)</Label>
                <Input
                  id="contact"
                  placeholder="Email or phone number for follow-up"
                  value={formData.contactInfo}
                  onChange={(e) => setFormData({ ...formData, contactInfo: e.target.value })}
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button type="button" variant="outline" className="flex-1 bg-transparent">
                  <Camera className="mr-2 h-4 w-4" />
                  Add Photos
                </Button>
                <Button type="submit" className="flex-1">
                  <Send className="mr-2 h-4 w-4" />
                  Submit Report
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
