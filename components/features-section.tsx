import { Card, CardContent } from "@/components/ui/card"
import { Waves, AlertCircle, Users, MapPin } from "lucide-react"

export function FeaturesSection() {
  const features = [
    {
      number: "1",
      icon: <AlertCircle className="h-8 w-8 text-accent" />,
      title: "Real-time Reporting",
      description:
        "Submit hazard reports instantly with location data, photos, and detailed descriptions to alert authorities and the community.",
    },
    {
      number: "2",
      icon: <Waves className="h-8 w-8 text-accent" />,
      title: "Hazard Monitoring",
      description:
        "Track dangerous conditions including rip currents, high waves, marine debris, and weather-related ocean hazards.",
    },
    {
      number: "3",
      icon: <Users className="h-8 w-8 text-accent" />,
      title: "Community Alerts",
      description:
        "Receive notifications about hazards in your area and contribute to a safer coastal environment for everyone.",
    },
    {
      number: "4",
      icon: <MapPin className="h-8 w-8 text-accent" />,
      title: "Interactive Maps",
      description:
        "View hazard locations on detailed maps with real-time updates and historical data for better decision making.",
    },
  ]

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-in fade-in-50 slide-in-from-bottom-5 duration-1000">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">Our Core Features</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Comprehensive tools for ocean safety monitoring and community protection
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card
              key={feature.number}
              className="border-border hover:shadow-lg transition-all duration-500 hover:scale-105 hover:-translate-y-2 animate-in fade-in-50 slide-in-from-bottom-10 duration-1000 group"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="text-4xl font-bold text-muted-foreground/30 transition-all duration-300 group-hover:text-accent/50 group-hover:scale-110">
                    {feature.number}
                  </div>
                  <div className="transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12">
                    {feature.icon}
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3 transition-colors duration-300 group-hover:text-accent">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
