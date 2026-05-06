"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Building2,
  Shield,
  TrendingUp,
  Users,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Layers,
  RefreshCcw,
  PieChart,
} from "lucide-react"
import { useApp } from "@/lib/context"
import { LanguageSelector } from "@/components/language-selector"
import { funds } from "@/lib/data"

export function PublicLanding() {
  const router = useRouter()
  const { login, t } = useApp()
  const [email, setEmail] = useState("")
  const [showLogin, setShowLogin] = useState(false)
  const [currentSlide, setCurrentSlide] = useState(0)

  const allProperties = funds
    .flatMap((fund) =>
      fund.properties.map((prop) => ({
        ...prop,
        fundName: fund.name,
        fundType: fund.type,
      })),
    )
    .filter(
      (p) =>
        funds
          .find((f) => f.type === "Retail")
          ?.properties.includes(funds.find((f) => f.type === "Retail")?.properties.find((fp) => fp.id === p.id) || p) ||
        true,
    )
    .slice(0, 5)

  const retailProperties = funds.find((f) => f.type === "Retail")?.properties || []

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % retailProperties.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [retailProperties.length])

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % retailProperties.length)
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + retailProperties.length) % retailProperties.length)

  const handleLogin = () => {
    if (email) {
      login(email, "investor")
      router.push("/portal")
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Beta Banner */}
      <div className="fixed top-0 left-0 right-0 z-[60] bg-amber-500 text-amber-950 text-center text-xs font-medium py-2 px-4">
        This is a beta version — features may change and some functionality is still in development.
      </div>

      {/* Header */}
      <header className="fixed top-8 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-sm flex items-center justify-center">
              <span className="font-bold text-primary-foreground text-sm">K</span>
            </div>
            <span className="font-semibold text-lg tracking-tight">Kontor</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
            <a href="#how-it-works" className="hover:text-foreground transition-colors">
              {t.nav.howItWorks}
            </a>
            <a href="#properties" className="hover:text-foreground transition-colors">
              {t.nav.properties}
            </a>
            <a href="#about" className="hover:text-foreground transition-colors">
              {t.nav.about}
            </a>
          </nav>
          <Button onClick={() => setShowLogin(!showLogin)} className="rounded-full px-6" variant="default">
            {t.nav.login}
          </Button>
        </div>

        {/* Login Dropdown */}
        {showLogin && (
          <div className="absolute top-full right-4 mt-2 w-80 bg-card border border-border rounded-lg shadow-lg p-4">
            <p className="text-sm text-muted-foreground mb-3">{t.login.prompt}</p>
            <Input
              type="email"
              placeholder={t.login.placeholder}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mb-3 h-12"
            />
            <Button onClick={handleLogin} className="w-full h-12 rounded-full">
              {t.login.continue} <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <div className="mt-3 pt-3 border-t border-border">
              <Button
                variant="ghost"
                className="w-full text-sm text-muted-foreground"
                onClick={() => {
                  login("admin@kontor.com", "admin")
                  router.push("/admin")
                }}
              >
                {t.login.adminAccess}
              </Button>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-secondary rounded-full px-4 py-2 mb-8">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-sm text-muted-foreground">{t.hero.badge}</span>
          </div>
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-medium tracking-tight text-balance mb-6">
            {t.hero.title}
            <br />
            <span className="text-muted-foreground">{t.hero.subtitle}</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 text-pretty">
            {t.hero.description}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="rounded-full px-8 h-14 text-base" onClick={() => setShowLogin(true)}>
              {t.hero.requestAccess} <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <Button size="lg" variant="outline" className="rounded-full px-8 h-14 text-base bg-transparent">
              {t.hero.viewProperties}
            </Button>
          </div>
        </div>
      </section>

      {/* Trust Badge */}
      <section className="py-8 border-y border-border bg-secondary/50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 text-center md:text-left">
            <div className="flex items-center gap-3">
              <Shield className="w-5 h-5 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">{t.trust.regulated}</span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">{t.trust.minInvestment}</span>
            </div>
            <div className="flex items-center gap-3">
              <Users className="w-5 h-5 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">{t.trust.accredited}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Property Carousel - Using retail properties from data */}
      <section id="properties" className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="relative rounded-2xl overflow-hidden bg-muted">
            <div className="relative aspect-[16/9] md:aspect-[21/9]">
              {retailProperties.map((property, index) => (
                <div
                  key={property.id}
                  className={`absolute inset-0 transition-opacity duration-700 ${
                    index === currentSlide ? "opacity-100" : "opacity-0 pointer-events-none"
                  }`}
                >
                  <img
                    src={`/modern-retail-shopping-center-.jpg?height=800&width=1600&query=modern retail shopping center ${property.location} architecture exterior daytime`}
                    alt={property.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                  <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 text-white">
                    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
                      <div>
                        <p className="text-sm opacity-70 mb-2">{t.featured.label}</p>
                        <h3 className="text-2xl md:text-4xl font-serif font-medium mb-2">{property.name}</h3>
                        <p className="text-sm md:text-base opacity-80">{property.location}</p>
                      </div>
                      <div className="flex flex-wrap gap-3 md:gap-4">
                        <div className="bg-white/10 backdrop-blur-sm rounded-lg px-4 py-2">
                          <p className="text-xs opacity-70">{t.properties.targetYield}</p>
                          <p className="text-lg font-semibold text-green-400">{property.yield}</p>
                        </div>
                        <div className="bg-white/10 backdrop-blur-sm rounded-lg px-4 py-2">
                          <p className="text-xs opacity-70">{t.portal.portfolio.occupancy}</p>
                          <p className="text-lg font-semibold">{property.occupancy}</p>
                        </div>
                        <div className="bg-white/10 backdrop-blur-sm rounded-lg px-4 py-2">
                          <p className="text-xs opacity-70">Size</p>
                          <p className="text-lg font-semibold">{property.size}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-white/10 backdrop-blur-sm hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors"
              aria-label="Previous property"
            >
              <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-white/10 backdrop-blur-sm hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors"
              aria-label="Next property"
            >
              <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
            </button>

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 md:hidden">
              {retailProperties.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentSlide ? "bg-white w-6" : "bg-white/50"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            <div className="hidden md:flex absolute top-4 left-1/2 -translate-x-1/2 gap-2 bg-black/30 backdrop-blur-sm rounded-full px-3 py-2">
              {retailProperties.map((prop, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`px-3 py-1 rounded-full text-xs transition-all ${
                    index === currentSlide ? "bg-white text-black font-medium" : "text-white/70 hover:text-white"
                  }`}
                >
                  {prop.location.split(",")[0]}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Fund Structure Explanation Section */}
      <section id="fund-structure" className="py-20 px-4 bg-secondary/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-medium mb-4">{t.fundStructure.title}</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">{t.fundStructure.subtitle}</p>
          </div>

          {/* Explanation Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {[
              { icon: Layers, ...t.fundStructure.cards[0] },
              { icon: PieChart, ...t.fundStructure.cards[1] },
              { icon: RefreshCcw, ...t.fundStructure.cards[2] },
            ].map((card, i) => (
              <Card key={i} className="bg-card border-border">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <card.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-medium mb-2">{card.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{card.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Fund Overview */}
          <div>
            <h3 className="text-xl font-medium mb-6 text-center">{t.fundStructure.fundsLabel}</h3>
            <div className="grid md:grid-cols-3 gap-6">
              {funds.map((fund) => (
                <Card key={fund.id} className="bg-card border-border overflow-hidden">
                  <div className="h-2 bg-primary" />
                  <CardContent className="p-6">
                    <Badge variant="outline" className="mb-3">
                      {fund.type}
                    </Badge>
                    <h4 className="font-medium text-lg mb-1">{fund.name}</h4>
                    <p className="text-sm text-muted-foreground mb-4">{fund.description}</p>
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <p className="text-xs text-muted-foreground">AUM</p>
                        <p className="font-medium">{fund.totalAUM}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">{t.portal.portfolio.yield}</p>
                        <p className="font-medium text-green-600">{fund.yield}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t border-border">
                      <span className="text-sm text-muted-foreground">
                        {fund.properties.length} {t.fundStructure.propertiesLabel}
                      </span>
                      <Button variant="ghost" size="sm" className="text-primary">
                        {t.fundStructure.viewFund} <ArrowRight className="w-4 h-4 ml-1" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-medium mb-4">{t.howItWorks.title}</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">{t.howItWorks.subtitle}</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Shield, ...t.howItWorks.steps[0] },
              { icon: Building2, ...t.howItWorks.steps[1] },
              { icon: TrendingUp, ...t.howItWorks.steps[2] },
            ].map((item, i) => (
              <Card key={i} className="bg-card border-border">
                <CardContent className="p-8">
                  <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center mb-6">
                    <item.icon className="w-6 h-6 text-foreground" />
                  </div>
                  <h3 className="text-xl font-medium mb-3">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-primary text-primary-foreground">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-medium mb-4">{t.cta.title}</h2>
          <p className="text-primary-foreground/70 mb-8 max-w-xl mx-auto">{t.cta.subtitle}</p>
          <Button size="lg" variant="secondary" className="rounded-full px-8 h-14" onClick={() => setShowLogin(true)}>
            {t.cta.button} <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-medium mb-4">{t.about.title}</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">{t.about.description}</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-border">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-primary rounded-sm flex items-center justify-center">
                <span className="font-bold text-primary-foreground text-xs">K</span>
              </div>
              <span className="font-medium">Kontor</span>
            </div>
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors">
                {t.footer.privacy}
              </a>
              <a href="#" className="hover:text-foreground transition-colors">
                {t.footer.terms}
              </a>
              <a href="#" className="hover:text-foreground transition-colors">
                {t.footer.contact}
              </a>
              <LanguageSelector />
            </div>
            <p className="text-sm text-muted-foreground">{t.footer.rights}</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
