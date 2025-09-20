"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Shield,
  MapPin,
  Thermometer,
  Wind,
  Waves,
  Users,
  AlertTriangle,
  Cloud,
  Eye,
  Droplets,
  Navigation,
} from "lucide-react"
import Link from "next/link"

export default function LiveMapPage() {
  const [selectedState, setSelectedState] = useState("maharashtra")
  const [weatherData, setWeatherData] = useState(null)

  // Mock data for Indian coastal states
  const coastalStates = [
    {
      id: "maharashtra",
      name: "Maharashtra",
      cities: ["Mumbai", "Pune", "Raigad", "Sindhudurg"],
      population: "11.24 crores",
      coastalLength: "720 km",
      coordinates: { lat: 19.7515, lng: 75.7139 },
    },
    {
      id: "gujarat",
      name: "Gujarat",
      cities: ["Ahmedabad", "Surat", "Kutch", "Jamnagar"],
      population: "6.04 crores",
      coastalLength: "1600 km",
      coordinates: { lat: 23.0225, lng: 72.5714 },
    },
    {
      id: "kerala",
      name: "Kerala",
      cities: ["Kochi", "Thiruvananthapuram", "Kozhikode", "Kollam"],
      population: "3.34 crores",
      coastalLength: "590 km",
      coordinates: { lat: 10.8505, lng: 76.2711 },
    },
    {
      id: "tamilnadu",
      name: "Tamil Nadu",
      cities: ["Chennai", "Coimbatore", "Madurai", "Kanyakumari"],
      population: "7.21 crores",
      coastalLength: "1076 km",
      coordinates: { lat: 11.1271, lng: 78.6569 },
    },
  ]

  const weatherConditions = [
    {
      location: "Mumbai Coast",
      temperature: "28°C",
      humidity: "78%",
      windSpeed: "15 km/h",
      waveHeight: "1.2m",
      visibility: "8 km",
      condition: "Partly Cloudy",
      risk: "Low",
    },
    {
      location: "Chennai Coast",
      temperature: "31°C",
      humidity: "82%",
      windSpeed: "22 km/h",
      waveHeight: "1.8m",
      visibility: "6 km",
      condition: "Monsoon",
      risk: "Medium",
    },
    {
      location: "Kochi Coast",
      temperature: "29°C",
      humidity: "85%",
      windSpeed: "18 km/h",
      waveHeight: "1.5m",
      visibility: "7 km",
      condition: "Heavy Rain",
      risk: "High",
    },
  ]

  const populationData = [
    { district: "Mumbai Suburban", population: "94.2 lakhs", density: "20,038/km²", coastal: true },
    { district: "Chennai", population: "46.8 lakhs", density: "26,903/km²", coastal: true },
    { district: "Kochi", population: "21.1 lakhs", density: "6,093/km²", coastal: true },
    { district: "Surat", population: "61.7 lakhs", density: "1,467/km²", coastal: true },
  ]

  const hazardAlerts = [
    {
      id: 1,
      type: "High Tide Warning",
      location: "Mumbai Coast",
      severity: "Medium",
      time: "2 hours ago",
      description: "Expected high tide of 4.2m at 6:30 PM",
    },
    {
      id: 2,
      type: "Cyclone Alert",
      location: "Tamil Nadu Coast",
      severity: "High",
      time: "4 hours ago",
      description: "Cyclone formation detected 200km offshore",
    },
    {
      id: 3,
      type: "Rip Current",
      location: "Goa Beaches",
      severity: "Low",
      time: "6 hours ago",
      description: "Strong rip currents reported at Baga Beach",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-cyan-500/20 to-transparent animate-pulse"></div>
        <div className="absolute top-20 right-20 w-80 h-80 bg-cyan-400/10 rounded-full blur-3xl animate-pulse neon-glow-cyan"></div>
        <div className="absolute bottom-40 left-32 w-64 h-64 bg-blue-400/15 rounded-full blur-3xl animate-pulse delay-1000 neon-glow-blue"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-all duration-300 neon-glow-text"
          >
            <Shield className="w-8 h-8 animate-pulse" />
            <span className="text-2xl font-bold">Navik</span>
          </Link>
          <div className="flex items-center gap-2">
            <Navigation className="w-5 h-5 text-cyan-400" />
            <span className="text-cyan-200">भारत तटीय निगरानी मानचित्र</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Map Section */}
          <div className="lg:col-span-2">
            <Card className="backdrop-blur-xl bg-slate-800/80 border-cyan-500/30 shadow-2xl neon-border">
              <CardHeader>
                <CardTitle className="text-white neon-glow-text flex items-center gap-2">
                  <MapPin className="w-6 h-6 text-cyan-400" />
                  India Coastal Live Map
                </CardTitle>
                <CardDescription className="text-cyan-200">
                  Real-time weather and hazard monitoring for Indian coastal regions
                </CardDescription>
              </CardHeader>
              <CardContent>
                {/* Interactive Map Placeholder */}
                <div className="relative h-96 bg-slate-700/50 rounded-lg border border-cyan-500/30 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-900/50 to-cyan-900/50">
                    {/* India Map SVG Placeholder */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <MapPin className="w-16 h-16 text-cyan-400 mx-auto mb-4 animate-pulse" />
                        <p className="text-cyan-200 text-lg">Interactive India Coastal Map</p>
                        <p className="text-cyan-300 text-sm">Click on coastal states for detailed information</p>
                      </div>
                    </div>

                    {/* Mock Interactive Points */}
                    <div
                      className="absolute top-1/4 left-1/3 w-4 h-4 bg-red-500 rounded-full animate-pulse cursor-pointer"
                      title="Mumbai - High Alert"
                    ></div>
                    <div
                      className="absolute top-2/3 right-1/3 w-4 h-4 bg-yellow-500 rounded-full animate-pulse cursor-pointer"
                      title="Chennai - Medium Alert"
                    ></div>
                    <div
                      className="absolute bottom-1/4 left-1/4 w-4 h-4 bg-green-500 rounded-full animate-pulse cursor-pointer"
                      title="Kochi - Low Alert"
                    ></div>
                  </div>
                </div>

                {/* State Selector */}
                <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3">
                  {coastalStates.map((state) => (
                    <Button
                      key={state.id}
                      variant={selectedState === state.id ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedState(state.id)}
                      className={
                        selectedState === state.id
                          ? "bg-cyan-600 hover:bg-cyan-500 text-white neon-button-cyan"
                          : "bg-transparent border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-slate-900"
                      }
                    >
                      {state.name}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Information Panel */}
          <div className="space-y-6">
            {/* Current Alerts */}
            <Card className="backdrop-blur-xl bg-slate-800/80 border-cyan-500/30 shadow-2xl neon-border">
              <CardHeader>
                <CardTitle className="text-white neon-glow-text flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-red-400" />
                  Active Alerts
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {hazardAlerts.map((alert) => (
                  <div key={alert.id} className="p-3 bg-slate-700/30 rounded-lg border border-cyan-500/20">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-white text-sm">{alert.type}</h4>
                      <Badge
                        variant={
                          alert.severity === "High"
                            ? "destructive"
                            : alert.severity === "Medium"
                              ? "default"
                              : "secondary"
                        }
                        className="text-xs"
                      >
                        {alert.severity}
                      </Badge>
                    </div>
                    <p className="text-xs text-cyan-200 mb-1">{alert.location}</p>
                    <p className="text-xs text-cyan-300">{alert.description}</p>
                    <p className="text-xs text-cyan-400 mt-1">{alert.time}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card className="backdrop-blur-xl bg-slate-800/80 border-cyan-500/30 shadow-2xl neon-border">
              <CardHeader>
                <CardTitle className="text-white neon-glow-text flex items-center gap-2">
                  <Users className="w-5 h-5 text-cyan-400" />
                  Coastal Statistics
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-cyan-400">7,516 km</div>
                    <div className="text-xs text-cyan-200">Total Coastline</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-cyan-400">40 Cr+</div>
                    <div className="text-xs text-cyan-200">Coastal Population</div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-cyan-400">9</div>
                    <div className="text-xs text-cyan-200">Coastal States</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-cyan-400">1,382</div>
                    <div className="text-xs text-cyan-200">Coastal Villages</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Detailed Information Tabs */}
        <div className="mt-8">
          <Card className="backdrop-blur-xl bg-slate-800/80 border-cyan-500/30 shadow-2xl neon-border">
            <Tabs defaultValue="weather" className="w-full">
              <TabsList className="grid w-full grid-cols-3 bg-slate-700/50">
                <TabsTrigger value="weather" className="data-[state=active]:bg-cyan-600 data-[state=active]:text-white">
                  Weather Conditions
                </TabsTrigger>
                <TabsTrigger
                  value="population"
                  className="data-[state=active]:bg-cyan-600 data-[state=active]:text-white"
                >
                  Population Density
                </TabsTrigger>
                <TabsTrigger
                  value="predictions"
                  className="data-[state=active]:bg-cyan-600 data-[state=active]:text-white"
                >
                  Predictions
                </TabsTrigger>
              </TabsList>

              <TabsContent value="weather" className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {weatherConditions.map((weather, index) => (
                    <Card
                      key={index}
                      className="bg-slate-700/30 border-cyan-500/20 hover:border-cyan-500/40 transition-colors"
                    >
                      <CardHeader className="pb-3">
                        <CardTitle className="text-white text-lg flex items-center gap-2">
                          <Cloud className="w-5 h-5 text-cyan-400" />
                          {weather.location}
                        </CardTitle>
                        <Badge
                          variant={
                            weather.risk === "High"
                              ? "destructive"
                              : weather.risk === "Medium"
                                ? "default"
                                : "secondary"
                          }
                          className="w-fit"
                        >
                          {weather.risk} Risk
                        </Badge>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="grid grid-cols-2 gap-3 text-sm">
                          <div className="flex items-center gap-2">
                            <Thermometer className="w-4 h-4 text-red-400" />
                            <span className="text-cyan-200">{weather.temperature}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Droplets className="w-4 h-4 text-blue-400" />
                            <span className="text-cyan-200">{weather.humidity}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Wind className="w-4 h-4 text-gray-400" />
                            <span className="text-cyan-200">{weather.windSpeed}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Waves className="w-4 h-4 text-cyan-400" />
                            <span className="text-cyan-200">{weather.waveHeight}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Eye className="w-4 h-4 text-yellow-400" />
                            <span className="text-cyan-200">{weather.visibility}</span>
                          </div>
                        </div>
                        <div className="text-cyan-300 text-sm font-medium">{weather.condition}</div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="population" className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {populationData.map((data, index) => (
                    <Card
                      key={index}
                      className="bg-slate-700/30 border-cyan-500/20 hover:border-cyan-500/40 transition-colors"
                    >
                      <CardHeader>
                        <CardTitle className="text-white text-lg flex items-center gap-2">
                          <Users className="w-5 h-5 text-cyan-400" />
                          {data.district}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <div className="text-2xl font-bold text-cyan-400">{data.population}</div>
                            <div className="text-sm text-cyan-200">Total Population</div>
                          </div>
                          <div>
                            <div className="text-2xl font-bold text-cyan-400">{data.density}</div>
                            <div className="text-sm text-cyan-200">Density</div>
                          </div>
                        </div>
                        {data.coastal && (
                          <Badge className="bg-cyan-600/20 text-cyan-300 border-cyan-500/30">Coastal District</Badge>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="predictions" className="p-6">
                <div className="space-y-6">
                  <div className="text-center">
                    <h3 className="text-xl font-bold text-white mb-4 neon-glow-text">24-Hour Weather Predictions</h3>
                    <p className="text-cyan-200">AI-powered predictions for Indian coastal regions</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <Card className="bg-slate-700/30 border-cyan-500/20">
                      <CardContent className="p-4 text-center">
                        <Waves className="w-8 h-8 text-cyan-400 mx-auto mb-2" />
                        <h4 className="font-semibold text-white">Wave Height</h4>
                        <p className="text-cyan-200 text-sm">Expected: 1.5-2.2m</p>
                        <p className="text-cyan-300 text-xs">Next 6 hours</p>
                      </CardContent>
                    </Card>

                    <Card className="bg-slate-700/30 border-cyan-500/20">
                      <CardContent className="p-4 text-center">
                        <Wind className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                        <h4 className="font-semibold text-white">Wind Speed</h4>
                        <p className="text-cyan-200 text-sm">Expected: 20-35 km/h</p>
                        <p className="text-cyan-300 text-xs">Next 12 hours</p>
                      </CardContent>
                    </Card>

                    <Card className="bg-slate-700/30 border-cyan-500/20">
                      <CardContent className="p-4 text-center">
                        <AlertTriangle className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
                        <h4 className="font-semibold text-white">Risk Level</h4>
                        <p className="text-cyan-200 text-sm">Medium to High</p>
                        <p className="text-cyan-300 text-xs">Evening hours</p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </Card>
        </div>
      </div>

      <style jsx>{`
        .neon-glow-cyan {
          box-shadow: 0 0 30px rgba(34, 211, 238, 0.4), 0 0 60px rgba(34, 211, 238, 0.2);
        }
        
        .neon-glow-blue {
          box-shadow: 0 0 30px rgba(59, 130, 246, 0.4), 0 0 60px rgba(59, 130, 246, 0.2);
        }
        
        .neon-glow-text {
          text-shadow: 0 0 10px rgba(34, 211, 238, 0.6), 0 0 20px rgba(34, 211, 238, 0.4);
        }
        
        .neon-border {
          box-shadow: 0 0 20px rgba(34, 211, 238, 0.2), inset 0 0 20px rgba(34, 211, 238, 0.1);
        }
        
        .neon-button-cyan {
          box-shadow: 0 0 20px rgba(34, 211, 238, 0.3);
        }
        
        .neon-button-cyan:hover {
          box-shadow: 0 0 30px rgba(34, 211, 238, 0.5);
        }
      `}</style>
    </div>
  )
}
