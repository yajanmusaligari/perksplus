"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle, AlertTriangle, Shield, Sparkles, Zap, Eye } from "lucide-react"
import CustomCursor from "@/components/custom-cursor"

export default function HomePage() {
  const [email, setEmail] = useState("")
  const [isSubscribed, setIsSubscribed] = useState(false)
  const [logoBrightness, setLogoBrightness] = useState(0.05)

  useEffect(() => {
    const handleScroll = () => {
      const heroSection = document.querySelector("h1")
      if (heroSection) {
        const rect = heroSection.getBoundingClientRect()
        const isOffScreen = rect.bottom < 0

        const scrollProgress = Math.max(0, Math.min(1, -rect.bottom / window.innerHeight))
        const newBrightness = isOffScreen ? 0.15 : 0.05 + scrollProgress * 0.1

        setLogoBrightness(newBrightness)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setIsSubscribed(true)
      setEmail("")
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      <CustomCursor />

      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 scale-150 transition-opacity duration-500 ease-out"
          style={{ opacity: logoBrightness }}
        >
          <img src="/images/perks-plus-logo.png" alt="Perks Plus Logo" className="w-96 h-96 object-contain" />
        </div>

        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-primary/8 via-primary/4 to-transparent rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-tl from-primary/6 via-primary/3 to-transparent rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-gradient-to-r from-primary/5 via-primary/8 to-primary/3 rounded-full blur-3xl animate-pulse delay-500" />

        <div
          className="absolute top-10 right-10 w-32 h-32 bg-gradient-to-br from-primary/10 to-primary/5 rounded-full blur-2xl animate-bounce"
          style={{ animationDuration: "6s" }}
        />
        <div
          className="absolute bottom-20 left-20 w-48 h-48 bg-gradient-to-tr from-primary/6 to-primary/12 rounded-full blur-2xl animate-bounce delay-2000"
          style={{ animationDuration: "8s" }}
        />

        <div className="absolute inset-0 bg-gradient-to-br from-primary/2 via-transparent to-primary/3 opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-tl from-transparent via-primary/1 to-primary/4 opacity-30" />

        <div className="absolute top-1/3 left-1/3 w-2 h-2 bg-primary/20 rounded-full animate-ping" />
        <div className="absolute top-2/3 right-1/3 w-1 h-1 bg-primary/30 rounded-full animate-ping delay-1000" />
        <div className="absolute bottom-1/3 left-2/3 w-1.5 h-1.5 bg-primary/25 rounded-full animate-ping delay-2000" />
      </div>

      <section className="relative px-4 py-32 text-center">
        <div className="mx-auto max-w-6xl relative z-10">
          <div className="inline-flex items-center gap-2 px-6 py-3 mb-8 glass-card rounded-full cursor-hover">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Revolutionary Road Safety Technology</span>
          </div>

          <h1 className="font-serif text-7xl md:text-8xl font-bold text-primary mb-8 premium-text-glow animate-fade-in cursor-hover">
            Perks Plus
          </h1>
          <h2 className="font-serif text-4xl md:text-5xl font-semibold mb-12 text-foreground/90 animate-fade-in-delay-1 cursor-hover">
            Terrasense – Smarter Roads, Safer Journeys.
          </h2>
          <p className="font-sans text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed animate-fade-in-delay-2 cursor-hover">
            A sensor-based innovation that detects potholes, speed breakers, and road deformations in real-time, sending
            cautions to upcoming vehicles.{" "}
            <span className="text-primary font-semibold">Prevent accidents. Improve road safety.</span>
          </p>

          <div className="grid grid-cols-3 gap-8 mt-16 max-w-2xl mx-auto">
            <div className="text-center cursor-hover">
              <div className="text-3xl font-bold text-primary mb-2">99.9%</div>
              <div className="text-sm text-muted-foreground">Detection Accuracy</div>
            </div>
            <div className="text-center cursor-hover">
              <div className="text-3xl font-bold text-primary mb-2">&lt;100ms</div>
              <div className="text-sm text-muted-foreground">Response Time</div>
            </div>
            <div className="text-center cursor-hover">
              <div className="text-3xl font-bold text-primary mb-2">24/7</div>
              <div className="text-sm text-muted-foreground">Monitoring</div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-20">
        <div className="mx-auto max-w-lg">
          <Card className="glass-card premium-glow premium-hover animate-fade-in-delay-3 cursor-hover">
            <CardContent className="p-12 text-center">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Zap className="w-10 h-10 text-primary" />
              </div>
              <h3 className="font-serif text-3xl font-semibold text-primary mb-4 premium-text-glow">Coming Soon</h3>
              <p className="text-muted-foreground mb-8 text-lg">Be the first to experience the future of road safety</p>

              {!isSubscribed ? (
                <form onSubmit={handleSubscribe} className="space-y-6">
                  <Input
                    type="email"
                    placeholder="Enter your email for exclusive early access"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-input/50 border-primary/20 text-foreground placeholder:text-muted-foreground h-14 text-lg backdrop-blur-sm cursor-hover"
                    required
                  />
                  <Button
                    type="submit"
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold h-14 text-lg premium-hover cursor-hover"
                  >
                    <Eye className="w-5 h-5 mr-2" />
                    Get Exclusive Access
                  </Button>
                </form>
              ) : (
                <div className="space-y-6">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <p className="text-primary font-semibold text-xl mb-2">Welcome to the Future!</p>
                    <p className="text-muted-foreground">
                      You'll be among the first to experience Terrasense technology.
                    </p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-6 premium-text-glow cursor-hover">
              Revolutionary Technology
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto cursor-hover">
              Advanced sensor technology meets intelligent algorithms to create the safest driving experience possible
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="glass-card premium-hover animate-fade-in-delay-4 cursor-hover">
              <CardContent className="p-10 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <AlertTriangle className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-serif text-2xl font-semibold mb-4 text-foreground">Intelligent Detection</h3>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Advanced AI algorithms identify potholes, speed breakers, and road anomalies with unprecedented
                  accuracy
                </p>
              </CardContent>
            </Card>

            <Card className="glass-card premium-hover animate-fade-in-delay-5 cursor-hover">
              <CardContent className="p-10 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Zap className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-serif text-2xl font-semibold mb-4 text-foreground">Real-Time Alerts</h3>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Instant notifications delivered to drivers with precise timing and location data for maximum safety
                </p>
              </CardContent>
            </Card>

            <Card className="glass-card premium-hover animate-fade-in-delay-6 cursor-hover">
              <CardContent className="p-10 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Shield className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-serif text-2xl font-semibold mb-4 text-foreground">Accident Prevention</h3>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Proactive safety measures that significantly reduce road accidents and protect lives through
                  innovation
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <footer className="px-4 py-16 border-t border-primary/10 mt-20">
        <div className="mx-auto max-w-6xl">
          <div className="text-center space-y-8">
            <div className="flex justify-center space-x-8">
              <a
                href="https://www.linkedin.com/company/perksplusofficial/"
                className="text-primary hover:text-primary/80 transition-all duration-300 cursor-hover premium-hover"
              >
                <span className="sr-only">LinkedIn</span>
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/theperkspluscompany/"
                className="text-primary hover:text-primary/80 transition-all duration-300 cursor-hover premium-hover"
              >
                <span className="sr-only">Instagram</span>
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.073-1.689-.073-4.849 0-3.204.013-3.583.072 4.948.149 4.354 2.617 6.78 6.979 6.98 1.281.057 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98-.059-1.281-.073-1.689-.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.057 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
            </div>
            <div className="space-y-4">
              <p className="text-primary font-semibold text-xl premium-text-glow cursor-hover">
                © 2025 Perks Plus. All Rights Reserved.
              </p>
              <p className="text-muted-foreground cursor-hover">Founder & CEO: T Shrithan Reddy</p>
              <p className="text-muted-foreground/60 text-sm cursor-hover">
                Revolutionizing road safety through intelligent technology
              </p>
            </div>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in { animation: fade-in 1s ease-out; }
        .animate-fade-in-delay-1 { animation: fade-in 1s ease-out 0.3s both; }
        .animate-fade-in-delay-2 { animation: fade-in 1s ease-out 0.6s both; }
        .animate-fade-in-delay-3 { animation: fade-in 1s ease-out 0.9s both; }
        .animate-fade-in-delay-4 { animation: fade-in 1s ease-out 1.2s both; }
        .animate-fade-in-delay-5 { animation: fade-in 1s ease-out 1.5s both; }
        .animate-fade-in-delay-6 { animation: fade-in 1s ease-out 1.8s both; }
      `}</style>
    </div>
  )
}
