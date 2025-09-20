"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Fish, Waves, Camera, Heart, MapPin, Calendar, Users, Thermometer } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"

interface MarineSpecies {
  id: string
  name: string
  scientificName: string
  status: "common" | "rare" | "endangered"
  location: string
  lastSeen: string
  temperature: string
  depth: string
  image: string
  description: string
  threats: string[]
  conservation: string
}

export default function OceanLifePage() {
  const [selectedSpecies, setSelectedSpecies] = useState<MarineSpecies | null>(null)
  const [filter, setFilter] = useState<"all" | "common" | "rare" | "endangered">("all")
  const { t } = useLanguage()

  const marineSpecies: MarineSpecies[] = [
    {
      id: "1",
      name: "Indian Ocean Humpback Dolphin",
      scientificName: "Sousa plumbea",
      status: "endangered",
      location: "Mumbai Coast",
      lastSeen: "2 days ago",
      temperature: "26°C",
      depth: "15-30m",
      image: "/humpback-dolphin-swimming.jpg",
      description:
        "A critically endangered species found along India's western coast. Known for their distinctive hump and playful behavior.",
      threats: ["Pollution", "Fishing nets", "Boat traffic"],
      conservation: "Protected under Wildlife Protection Act",
    },
    {
      id: "2",
      name: "Green Sea Turtle",
      scientificName: "Chelonia mydas",
      status: "endangered",
      location: "Goa Beaches",
      lastSeen: "1 week ago",
      temperature: "28°C",
      depth: "5-40m",
      image: "/green-sea-turtle-underwater.jpg",
      description: "Large sea turtles that nest on Indian beaches. Crucial for marine ecosystem health.",
      threats: ["Plastic pollution", "Beach development", "Illegal harvesting"],
      conservation: "Nesting sites protected, rescue programs active",
    },
    {
      id: "3",
      name: "Whale Shark",
      scientificName: "Rhincodon typus",
      status: "rare",
      location: "Gujarat Waters",
      lastSeen: "3 days ago",
      temperature: "25°C",
      depth: "0-50m",
      image: "/whale-shark-swimming-ocean.jpg",
      description: "The world's largest fish, gentle giants that feed on plankton. Popular with eco-tourists.",
      threats: ["Ship strikes", "Fishing pressure", "Climate change"],
      conservation: "Marine protected areas established",
    },
    {
      id: "4",
      name: "Indian Mackerel",
      scientificName: "Rastrelliger kanagurta",
      status: "common",
      location: "Kerala Coast",
      lastSeen: "Today",
      temperature: "27°C",
      depth: "10-200m",
      image: "/indian-mackerel-school-fish.jpg",
      description: "Important commercial fish species, forms large schools in coastal waters.",
      threats: ["Overfishing", "Water pollution"],
      conservation: "Sustainable fishing practices promoted",
    },
    {
      id: "5",
      name: "Olive Ridley Turtle",
      scientificName: "Lepidochelys olivacea",
      status: "rare",
      location: "Odisha Coast",
      lastSeen: "5 days ago",
      temperature: "26°C",
      depth: "0-15m",
      image: "/olive-ridley-turtle-beach-nesting.jpg",
      description:
        "Known for mass nesting events called arribadas. Odisha hosts one of the world's largest nesting sites.",
      threats: ["Coastal development", "Light pollution", "Fishing nets"],
      conservation: "Rookery protection, community involvement programs",
    },
    {
      id: "6",
      name: "Manta Ray",
      scientificName: "Mobula birostris",
      status: "rare",
      location: "Maldives Border",
      lastSeen: "1 week ago",
      temperature: "29°C",
      depth: "0-120m",
      image: "/manta-ray-underwater-graceful.jpg",
      description:
        "Graceful giants with wingspans up to 7 meters. Filter feeders that play important ecological roles.",
      threats: ["Plastic ingestion", "Tourism pressure", "Fishing gear entanglement"],
      conservation: "Marine sanctuary protection, research programs",
    },
  ]

  const filteredSpecies = marineSpecies.filter((species) => filter === "all" || species.status === filter)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "endangered":
        return "bg-red-500/20 text-red-400 border-red-500/30"
      case "rare":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
      case "common":
        return "bg-green-500/20 text-green-400 border-green-500/30"
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-500/30"
    }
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

      {/* Floating Marine Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-float-marine"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${6 + Math.random() * 4}s`,
            }}
          >
            {i % 3 === 0 ? (
              <Fish className="w-4 h-4 text-cyan-400/60 neon-glow-cyan-small" />
            ) : i % 3 === 1 ? (
              <Waves className="w-3 h-3 text-blue-400/50 neon-glow-blue-small" />
            ) : (
              <div className="w-2 h-2 rounded-full bg-teal-400/55 neon-glow-teal-small" />
            )}
          </div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in-up">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Fish className="w-10 h-10 text-cyan-400 neon-glow-icon" />
            <h1 className="text-4xl font-bold text-white neon-glow-text">Ocean Life Monitor</h1>
          </div>
          <p className="text-xl text-cyan-200 max-w-3xl mx-auto">
            Discover and track marine species along India's coastline. Real-time sightings, conservation status, and
            ecosystem health data.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-8 animate-fade-in-up delay-200">
          {["all", "common", "rare", "endangered"].map((status) => (
            <Button
              key={status}
              variant={filter === status ? "default" : "outline"}
              onClick={() => setFilter(status as any)}
              className={`transition-all duration-300 hover:scale-105 ${
                filter === status
                  ? "bg-cyan-600 hover:bg-cyan-500 neon-button-cyan"
                  : "bg-transparent border-cyan-500/30 text-cyan-200 hover:border-cyan-400 hover:text-cyan-300"
              }`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
              <Badge variant="secondary" className="ml-2 bg-cyan-500/20 text-cyan-300">
                {status === "all" ? marineSpecies.length : marineSpecies.filter((s) => s.status === status).length}
              </Badge>
            </Button>
          ))}
        </div>

        {/* Species Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredSpecies.map((species, index) => (
            <Card
              key={species.id}
              className="cursor-pointer transition-all duration-300 transform hover:scale-105 animate-fade-in-up backdrop-blur-xl bg-slate-800/80 border-cyan-500/30 hover:border-cyan-400/60 neon-border group"
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => setSelectedSpecies(species)}
            >
              <div className="relative overflow-hidden rounded-t-lg">
                <img
                  src={species.image || "/placeholder.svg"}
                  alt={species.name}
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4">
                  <Badge className={`${getStatusColor(species.status)} border`}>{species.status}</Badge>
                </div>
                <div className="absolute bottom-4 left-4 flex items-center gap-2 text-white">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm">{species.location}</span>
                </div>
              </div>
              <CardHeader className="pb-2">
                <CardTitle className="text-white text-lg">{species.name}</CardTitle>
                <CardDescription className="text-cyan-200 italic text-sm">{species.scientificName}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-cyan-200">
                    <Calendar className="w-4 h-4" />
                    <span>Last seen: {species.lastSeen}</span>
                  </div>
                  <div className="flex items-center gap-2 text-cyan-200">
                    <Thermometer className="w-4 h-4" />
                    <span>Water temp: {species.temperature}</span>
                  </div>
                  <div className="flex items-center gap-2 text-cyan-200">
                    <Waves className="w-4 h-4" />
                    <span>Depth: {species.depth}</span>
                  </div>
                </div>
                <p className="text-cyan-100 text-sm mt-3 line-clamp-2">{species.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Species Detail Modal */}
        {selectedSpecies && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <Card className="max-w-2xl w-full max-h-[90vh] overflow-y-auto backdrop-blur-xl bg-slate-800/95 border-cyan-500/30 neon-border">
              <div className="relative">
                <img
                  src={selectedSpecies.image || "/placeholder.svg"}
                  alt={selectedSpecies.name}
                  className="w-full h-64 object-cover"
                />
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedSpecies(null)}
                  className="absolute top-4 right-4 bg-black/50 hover:bg-black/70 text-white"
                >
                  ✕
                </Button>
                <div className="absolute bottom-4 left-4">
                  <Badge className={`${getStatusColor(selectedSpecies.status)} border`}>{selectedSpecies.status}</Badge>
                </div>
              </div>
              <CardHeader>
                <CardTitle className="text-white text-2xl">{selectedSpecies.name}</CardTitle>
                <CardDescription className="text-cyan-200 italic">{selectedSpecies.scientificName}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-cyan-100">{selectedSpecies.description}</p>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <h4 className="text-white font-semibold flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      Location Details
                    </h4>
                    <div className="text-cyan-200 text-sm space-y-1">
                      <p>Location: {selectedSpecies.location}</p>
                      <p>Last seen: {selectedSpecies.lastSeen}</p>
                      <p>Water temperature: {selectedSpecies.temperature}</p>
                      <p>Typical depth: {selectedSpecies.depth}</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h4 className="text-white font-semibold flex items-center gap-2">
                      <Heart className="w-4 h-4" />
                      Conservation
                    </h4>
                    <p className="text-cyan-200 text-sm">{selectedSpecies.conservation}</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="text-white font-semibold">Current Threats</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedSpecies.threats.map((threat, index) => (
                      <Badge key={index} variant="outline" className="bg-red-500/10 text-red-400 border-red-500/30">
                        {threat}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Action Buttons */}
        <div className="text-center space-y-4 animate-fade-in-up delay-600">
          <div className="flex flex-wrap justify-center gap-4">
            <Button className="bg-cyan-600 hover:bg-cyan-500 text-white transition-all duration-300 hover:scale-105 neon-button-cyan">
              <Camera className="w-4 h-4 mr-2" />
              Report Sighting
            </Button>
            <Button
              variant="outline"
              className="bg-transparent border-cyan-500/30 text-cyan-200 hover:border-cyan-400 hover:text-cyan-300 transition-all duration-300 hover:scale-105"
            >
              <Users className="w-4 h-4 mr-2" />
              Join Conservation
            </Button>
          </div>
          <p className="text-cyan-200 text-sm">
            Help us protect India's marine biodiversity by reporting sightings and supporting conservation efforts.
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes float-marine {
          0%, 100% { 
            transform: translateY(0px) rotate(0deg) scale(1); 
            opacity: 0.6;
          }
          50% { 
            transform: translateY(-40px) rotate(180deg) scale(1.1); 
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
        
        .animate-float-marine {
          animation: float-marine 10s ease-in-out infinite;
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
          filter: drop-shadow(0 0 8px rgba(34, 211, 238, 0.6));
        }
        
        .neon-glow-blue-small {
          filter: drop-shadow(0 0 8px rgba(59, 130, 246, 0.6));
        }
        
        .neon-glow-teal-small {
          box-shadow: 0 0 10px rgba(20, 184, 166, 0.6), 0 0 20px rgba(20, 184, 166, 0.4);
        }
        
        .neon-glow-text {
          text-shadow: 0 0 10px rgba(34, 211, 238, 0.5), 0 0 20px rgba(34, 211, 238, 0.3);
        }
        
        .neon-glow-icon {
          filter: drop-shadow(0 0 15px rgba(34, 211, 238, 0.6));
        }
        
        .neon-border {
          box-shadow: 0 0 20px rgba(34, 211, 238, 0.2), inset 0 0 20px rgba(34, 211, 238, 0.1);
        }
        
        .neon-button-cyan {
          box-shadow: 0 0 15px rgba(34, 211, 238, 0.3);
        }
        
        .neon-button-cyan:hover {
          box-shadow: 0 0 25px rgba(34, 211, 238, 0.5);
        }
        
        .delay-200 { animation-delay: 0.2s; }
        .delay-600 { animation-delay: 0.6s; }
        
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  )
}
