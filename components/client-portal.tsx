"use client"

import { useState } from "react"
import { useApp } from "@/lib/context"
import { PortalDashboard } from "@/components/portal/dashboard"
import { PortalPortfolio } from "@/components/portal/portfolio"
import { PortalMarket } from "@/components/portal/market"
import { PortalReports } from "@/components/portal/reports"
import { LayoutDashboard, Briefcase, TrendingUp, FileText, LogOut } from "lucide-react"
import { useRouter } from "next/navigation"

type Tab = "dashboard" | "portfolio" | "market" | "reports"

export function ClientPortal() {
  const [activeTab, setActiveTab] = useState<Tab>("dashboard")
  const { user, logout, t } = useApp()
  const router = useRouter()

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  const tabs = [
    { id: "dashboard" as Tab, label: t.portal.tabs.dashboard, icon: LayoutDashboard },
    { id: "portfolio" as Tab, label: t.portal.tabs.portfolio, icon: Briefcase },
    { id: "market" as Tab, label: t.portal.tabs.market, icon: TrendingUp },
    { id: "reports" as Tab, label: t.portal.tabs.reports, icon: FileText },
  ]

  return (
    <div className="dark min-h-screen bg-background text-foreground pb-20 md:pb-0">
      {/* Desktop Header - using semantic design tokens */}
      <header className="hidden md:block border-b border-border bg-background/95 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-sm flex items-center justify-center">
                <span className="font-bold text-primary-foreground text-sm">K</span>
              </div>
              <span className="font-semibold text-lg tracking-tight">Kontor</span>
            </div>
            <nav className="flex items-center gap-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-colors ${
                    activeTab === tab.id
                      ? "bg-secondary text-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">{user?.email}</span>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Header */}
      <header className="md:hidden border-b border-border bg-background/95 backdrop-blur-sm sticky top-0 z-50">
        <div className="px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-sm flex items-center justify-center">
              <span className="font-bold text-primary-foreground text-sm">K</span>
            </div>
            <span className="font-semibold text-lg tracking-tight">Kontor</span>
          </div>
          <button onClick={handleLogout} className="text-muted-foreground hover:text-foreground transition-colors">
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto">
        {activeTab === "dashboard" && <PortalDashboard />}
        {activeTab === "portfolio" && <PortalPortfolio />}
        {activeTab === "market" && <PortalMarket />}
        {activeTab === "reports" && <PortalReports />}
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-border z-50">
        <div className="flex items-center justify-around py-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-colors ${
                activeTab === tab.id ? "text-foreground" : "text-muted-foreground"
              }`}
            >
              <tab.icon className={`w-5 h-5 ${activeTab === tab.id ? "text-primary" : ""}`} />
              <span className="text-xs">{tab.label}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  )
}
