"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useApp } from "@/lib/context"
import { funds, userHoldings } from "@/lib/data"
import { TrendingUp, TrendingDown, Layers, Newspaper } from "lucide-react"

export function PortalDashboard() {
  const { user, t } = useApp()

  const holdings = userHoldings.map((holding) => {
    const fund = funds.find((f) => f.id === holding.fundId)!
    const currentValue = holding.fractions * Number.parseFloat(fund.fractionPrice.replace(/[€,]/g, ""))
    return {
      ...holding,
      fund,
      currentValue: `€${currentValue.toLocaleString()}`,
      change: fund.change,
    }
  })

  const totalValue = holdings.reduce((sum, h) => {
    return sum + Number.parseFloat(h.currentValue.replace(/[€,]/g, ""))
  }, 0)

  const stats = [
    { label: t.portal.dashboard.stats.totalReturn, value: "+18.4%", trend: "up" },
    { label: t.portal.dashboard.stats.yield, value: "5.5%", trend: "up" },
    { label: t.portal.dashboard.stats.funds, value: holdings.length.toString(), trend: "neutral" },
    { label: t.portal.dashboard.stats.pendingOrders, value: "2", trend: "neutral" },
  ]

  return (
    <div className="p-4 md:p-6 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
        <div>
          <p className="text-xs uppercase tracking-widest text-muted-foreground/60 mb-2">
            {t.portal.dashboard.overview}
          </p>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">
            {t.portal.dashboard.welcome}, {user?.name || "Investor"}
          </h1>
        </div>
        <Card className="bg-card border-border">
          <CardContent className="p-5">
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground/60 mb-1">
              {t.portal.dashboard.totalAUM}
            </p>
            <p className="text-3xl font-bold text-foreground tabular-nums">€{totalValue.toLocaleString()}</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <Card key={i} className="bg-card border-border">
            <CardContent className="p-5">
              <p className="text-[10px] uppercase tracking-widest text-muted-foreground/60 mb-2">{stat.label}</p>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-foreground tabular-nums">{stat.value}</span>
                {stat.trend === "up" && <TrendingUp className="w-5 h-5 text-green-400" />}
                {stat.trend === "down" && <TrendingDown className="w-5 h-5 text-red-400" />}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Fund Holdings */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-4 border-b border-border">
            <CardTitle className="text-xs uppercase tracking-widest text-muted-foreground/60 font-medium flex items-center gap-2">
              <Layers className="w-4 h-4 text-primary" />
              {t.portal.dashboard.holdings}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 space-y-3">
            {holdings.map((holding, i) => (
              <div key={i} className="p-4 bg-secondary/30 rounded-lg border border-border/50">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-base font-semibold text-foreground">{holding.fund.name}</span>
                    <Badge
                      variant="outline"
                      className="text-[10px] uppercase bg-secondary border-border text-muted-foreground"
                    >
                      {holding.fund.type}
                    </Badge>
                  </div>
                  <span
                    className={`text-sm font-semibold ${holding.change.startsWith("+") ? "text-green-400" : "text-red-400"}`}
                  >
                    {holding.change}
                  </span>
                </div>
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-muted-foreground/60 mb-0.5">
                      {holding.fractions} {t.portal.dashboard.fractions} @ {holding.fund.fractionPrice}
                    </p>
                    <p className="text-[10px] uppercase tracking-wider text-muted-foreground/40">
                      {holding.fund.properties.length} {t.portal.dashboard.viewProperties.toLowerCase().split(" ")[1]}
                    </p>
                  </div>
                  <p className="text-xl font-bold text-foreground tabular-nums">{holding.currentValue}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* News Feed */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-4 border-b border-border">
            <CardTitle className="text-xs uppercase tracking-widest text-muted-foreground/60 font-medium flex items-center gap-2">
              <Newspaper className="w-4 h-4 text-primary" />
              {t.portal.dashboard.news}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 space-y-3">
            {t.portal.dashboard.newsItems.map((item, i) => (
              <div key={i} className="p-4 bg-secondary/30 rounded-lg border border-border/50">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <p className="text-sm font-medium text-foreground leading-relaxed">{item.title}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge
                    variant="outline"
                    className="text-[10px] uppercase bg-secondary border-border text-muted-foreground"
                  >
                    {item.fund}
                  </Badge>
                  <span className="text-[10px] uppercase tracking-wider bg-primary/20 text-primary px-2 py-1 rounded font-medium">
                    {item.type}
                  </span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
