"use client"

import { useState, useEffect } from "react"
import SplashScreen from "@/components/splash-screen"
import Navigation from "@/components/navigation"
import Hero from "@/components/hero"
import Services from "@/components/services"
import Portfolio from "@/components/portfolio"
import Team from "@/components/team"
import Contact from "@/components/contact"
import WhatsAppButton from "@/components/whatsapp-button"
import Location from "@/components/location"

export default function Home() {
  const [showSplash, setShowSplash] = useState(true)

  const handleAccessSite = () => {
    setShowSplash(false)
  }

  useEffect(() => {
    const splashTimer = setTimeout(() => {
      setShowSplash(false)
    }, 4000)

    return () => clearTimeout(splashTimer)
  }, [])

  if (showSplash) {
    return <SplashScreen onAccess={handleAccessSite} />
  }

  return (
    <main className="w-full">
      <Navigation />
      <Hero />
      <Services />
      <Portfolio />
      <Team />
      <Contact />
      <Location />
      <WhatsAppButton />
    </main>
  )
}
