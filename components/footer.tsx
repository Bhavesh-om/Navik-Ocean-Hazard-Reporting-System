"use client"

import { Shield, Mail, Phone, MapPin } from "lucide-react"
import { useLanguage } from "../hooks/useLanguage"

export function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="bg-primary text-primary-foreground py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4 group">
              <Shield className="h-8 w-8 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12" />
              <span className="text-2xl font-bold transition-colors duration-300 group-hover:text-accent">Navik</span>
            </div>
            <p className="text-primary-foreground/80 mb-6 leading-relaxed">{t("footerDescription")}</p>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm transition-all duration-300 hover:translate-x-2 hover:text-accent">
                <Phone className="h-4 w-4" />
                <span>{t("emergency")}: 911</span>
              </div>
              <div className="flex items-center gap-2 text-sm transition-all duration-300 hover:translate-x-2 hover:text-accent">
                <Mail className="h-4 w-4" />
                <span>info@navik.org</span>
              </div>
              <div className="flex items-center gap-2 text-sm transition-all duration-300 hover:translate-x-2 hover:text-accent">
                <MapPin className="h-4 w-4" />
                <span>{t("coastalSafety")}</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">{t("quickLinks")}</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>
                <a href="/" className="hover:text-primary-foreground transition-all duration-300 hover:translate-x-1">
                  {t("home")}
                </a>
              </li>
              <li>
                <a
                  href="#report"
                  className="hover:text-primary-foreground transition-all duration-300 hover:translate-x-1"
                >
                  {t("reportHazard")}
                </a>
              </li>
              <li>
                <a
                  href="#alerts"
                  className="hover:text-primary-foreground transition-all duration-300 hover:translate-x-1"
                >
                  {t("currentAlerts")}
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  className="hover:text-primary-foreground transition-all duration-300 hover:translate-x-1"
                >
                  {t("about")}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">{t("resources")}</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>
                <a href="#" className="hover:text-primary-foreground transition-all duration-300 hover:translate-x-1">
                  {t("safetyGuidelines")}
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition-all duration-300 hover:translate-x-1">
                  {t("emergencyContacts")}
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition-all duration-300 hover:translate-x-1">
                  {t("weatherUpdates")}
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition-all duration-300 hover:translate-x-1">
                  {t("beachConditions")}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-12 pt-8 text-center text-sm text-primary-foreground/60">
          <p>
            &copy; 2025 Navik. {t("allRightsReserved")}. {t("protectingCommunities")}.
          </p>
        </div>
      </div>
    </footer>
  )
}
