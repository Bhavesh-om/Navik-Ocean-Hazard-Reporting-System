import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, Clock, MapPin } from "lucide-react"

export function AlertsSection() {
  const alerts = [
    {
      id: 1,
      type: "Rip Current",
      location: "Sunset Beach, CA",
      severity: "High",
      time: "2 hours ago",
      description: "Strong rip currents observed near the main lifeguard station. Multiple rescues reported.",
    },
    {
      id: 2,
      type: "High Waves",
      location: "Malibu Point, CA",
      severity: "Moderate",
      time: "4 hours ago",
      description: "Wave heights reaching 8-10 feet with dangerous shore break conditions.",
    },
    {
      id: 3,
      type: "Marine Debris",
      location: "Santa Monica Pier, CA",
      severity: "Low",
      time: "6 hours ago",
      description: "Large pieces of driftwood and debris washing ashore near the pier.",
    },
  ]

  const getSeverityColor = (severity: string) => {
    switch (severity.toLowerCase()) {
      case "critical":
        return "destructive"
      case "high":
        return "destructive"
      case "moderate":
        return "default"
      case "low":
        return "secondary"
      default:
        return "secondary"
    }
  }

  return (
    <section id="alerts" className="py-24 px-4 sm:px-6 lg:px-8 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">Current Hazard Alerts</h2>
          <p className="text-lg text-muted-foreground text-balance">
            Stay informed about active ocean hazards in your area
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {alerts.map((alert) => (
            <Card key={alert.id} className="border-border hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-accent" />
                    {alert.type}
                  </CardTitle>
                  <Badge variant={getSeverityColor(alert.severity)}>{alert.severity}</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  {alert.location}
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  {alert.time}
                </div>
                <p className="text-sm text-foreground leading-relaxed">{alert.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
