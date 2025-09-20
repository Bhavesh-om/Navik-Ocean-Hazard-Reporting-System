"use client"

import { Button } from "@/components/ui/button"
import { Shield, Phone, Map } from "lucide-react"
import Link from "next/link"
import { useLanguage } from "@/hooks/useLanguage"

export function HeroSection() {
  const { t } = useLanguage()

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-gradient-to-b from-slate-900 via-blue-900 to-slate-900 transition-all duration-1000"
        style={{
          backgroundImage: `url('/dramatic-black-and-white-ocean-waves.jpg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-cyan-500/20 to-transparent animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-blue-500/30 to-transparent animate-pulse delay-500"></div>
        <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-teal-500/25 to-transparent animate-pulse delay-1000"></div>
      </div>

      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-20 w-80 h-80 bg-cyan-400/10 rounded-full blur-3xl animate-pulse neon-glow-cyan"></div>
        <div className="absolute bottom-40 left-32 w-64 h-64 bg-blue-400/15 rounded-full blur-3xl animate-pulse delay-1000 neon-glow-blue"></div>
        <div className="absolute top-1/2 right-1/3 w-72 h-72 bg-teal-400/12 rounded-full blur-3xl animate-pulse delay-2000 neon-glow-teal"></div>
      </div>

      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto animate-in fade-in-50 slide-in-from-bottom-10 duration-1000">
        <div className="flex items-center justify-center gap-3 mb-6 group">
          <Shield className="h-12 w-12 text-cyan-400 animate-bounce group-hover:animate-pulse transition-all duration-300 neon-glow-icon" />
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-white animate-in slide-in-from-left-10 duration-1000 delay-300 neon-glow-text">
            Navik
          </h1>
        </div>

        <p className="text-xl sm:text-2xl lg:text-3xl text-cyan-100 mb-8 font-light leading-relaxed text-balance animate-in fade-in-50 slide-in-from-bottom-5 duration-1000 delay-500">
          {t("heroTagline")}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            size="lg"
            className="bg-cyan-600 hover:bg-cyan-500 text-white px-8 py-3 text-lg transition-all duration-300 hover:scale-105 hover:shadow-lg animate-in slide-in-from-left-5 duration-1000 delay-700 neon-button-cyan"
          >
            {t("reportHazard")}
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-slate-900 px-8 py-3 text-lg bg-transparent transition-all duration-300 hover:scale-105 hover:shadow-lg animate-in slide-in-from-right-5 duration-1000 delay-700 group neon-button-outline"
          >
            <Link href="/ocean-life">
              <Map className="mr-2 h-5 w-5 group-hover:animate-bounce" />
              {t("oceanLife")}
            </Link>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-red-400 text-red-400 hover:bg-red-400 hover:text-slate-900 px-8 py-3 text-lg bg-transparent transition-all duration-300 hover:scale-105 hover:shadow-lg animate-in slide-in-from-right-5 duration-1000 delay-900 group neon-button-emergency"
          >
            <Phone className="mr-2 h-5 w-5 group-hover:animate-bounce" />
            {t("emergency")}: 108
          </Button>
        </div>
      </div>

      <div className="absolute inset-0 pointer-events-none">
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

      <style jsx>{`
        .neon-glow-cyan {
          box-shadow: 0 0 30px rgba(34, 211, 238, 0.4), 0 0 60px rgba(34, 211, 238, 0.2);
        }
        
        .neon-glow-blue {
          box-shadow: 0 0 30px rgba(59, 130, 246, 0.4), 0 0 60px rgba(59, 130, 246, 0.2);
        }
        
        .neon-glow-teal {
          box-shadow: 0 0 30px rgba(20, 184, 166, 0.4), 0 0 60px rgba(20, 184, 166, 0.2);
        }
        
        .neon-glow-cyan-small {
          box-shadow: 0 0 10px rgba(34, 211, 238, 0.8), 0 0 20px rgba(34, 211, 238, 0.4);
        }
        
        .neon-glow-blue-small {
          box-shadow: 0 0 10px rgba(59, 130, 246, 0.8), 0 0 20px rgba(59, 130, 246, 0.4);
        }
        
        .neon-glow-teal-small {
          box-shadow: 0 0 10px rgba(20, 184, 166, 0.8), 0 0 20px rgba(20, 184, 166, 0.4);
        }
        
        .neon-glow-text {
          text-shadow: 0 0 10px rgba(34, 211, 238, 0.6), 0 0 20px rgba(34, 211, 238, 0.4), 0 0 30px rgba(34, 211, 238, 0.2);
        }
        
        .neon-glow-icon {
          filter: drop-shadow(0 0 10px rgba(34, 211, 238, 0.6)) drop-shadow(0 0 20px rgba(34, 211, 238, 0.4));
        }
        
        .neon-button-cyan {
          box-shadow: 0 0 20px rgba(34, 211, 238, 0.3);
        }
        
        .neon-button-cyan:hover {
          box-shadow: 0 0 30px rgba(34, 211, 238, 0.5), 0 0 40px rgba(34, 211, 238, 0.3);
        }
        
        .neon-button-outline {
          box-shadow: 0 0 15px rgba(34, 211, 238, 0.2);
        }
        
        .neon-button-outline:hover {
          box-shadow: 0 0 25px rgba(34, 211, 238, 0.4), 0 0 35px rgba(34, 211, 238, 0.2);
        }
        
        .neon-button-emergency {
          box-shadow: 0 0 15px rgba(255, 0, 0, 0.2);
        }
        
        .neon-button-emergency:hover {
          box-shadow: 0 0 25px rgba(255, 0, 0, 0.4), 0 0 35px rgba(255, 0, 0, 0.2);
        }
        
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
        
        .animate-float-neon {
          animation: float-neon 8s ease-in-out infinite;
        }
      `}</style>
    </section>
  )
}
