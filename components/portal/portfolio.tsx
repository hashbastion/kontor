"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, ChevronDown, ChevronUp, Building2 } from "lucide-react"
import { useApp } from "@/lib/context"
import { funds, userHoldings } from "@/lib/data"

export function PortalPortfolio() {
  const { t } = useApp()
  const [expandedFund, setExpandedFund] = useState<string | null>(null)

  const portfolio = userHoldings.map((holding) => {
    const fund = funds.find((f) => f.id === holding.fundId)!
    const currentValue = holding.fractions * Number.parseFloat(fund.fractionPrice.replace(/[€,]/g, ""))
    return {
      ...holding,
      fund,
      currentValue,
      formattedValue: `€${currentValue.toLocaleString()}`,
    }
  })

  const totalValue = portfolio.reduce((sum, p) => sum + p.currentValue, 0)
  const avgYield = portfolio.reduce((sum, p) => sum + Number.parseFloat(p.fund.yield), 0) / portfolio.length

  return (
    <div className="p-4 md:p-6 space-y-8">
      <div>
        <p className="text-xs uppercase tracking-widest text-muted-foreground/60 mb-2">{t.portal.portfolio.subtitle}</p>
        <h1 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">{t.portal.portfolio.title}</h1>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <Card className="bg-card border-border">
          <CardContent className="p-5 text-center">
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground/60 mb-2">
              {t.portal.portfolio.totalValue}
            </p>
            <p className="text-2xl md:text-3xl font-bold text-foreground tabular-nums">
              €{(totalValue / 1000).toFixed(0)}K
            </p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-5 text-center">
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground/60 mb-2">
              {t.portal.portfolio.avgYield}
            </p>
            <p className="text-2xl md:text-3xl font-bold text-green-400 tabular-nums">{avgYield.toFixed(1)}%</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-5 text-center">
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground/60 mb-2">
              {t.portal.portfolio.funds}
            </p>
            <p className="text-2xl md:text-3xl font-bold text-foreground">{portfolio.length}</p>
          </CardContent>
        </Card>
      </div>

      {/* Fund Cards with Expandable Properties */}
      <div className="space-y-4">
        {portfolio.map((item) => (
          <Card key={item.fundId} className="bg-card border-border overflow-hidden">
            <div className="p-5">
              <div className="flex items-start justify-between mb-5">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-bold text-foreground">{item.fund.name}</h3>
                    <Badge
                      variant="outline"
                      className="text-[10px] uppercase bg-secondary border-border text-muted-foreground"
                    >
                      {item.fund.type}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground/80">{item.fund.description}</p>
                </div>
                <span
                  className={`text-base font-bold ${item.fund.change.startsWith("+") ? "text-green-400" : "text-red-400"}`}
                >
                  {item.fund.change}
                </span>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-5 p-4 bg-secondary/30 rounded-lg border border-border/50">
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground/60 mb-1">
                    {t.portal.portfolio.yourFractions}
                  </p>
                  <p className="text-lg font-bold text-foreground tabular-nums">{item.fractions}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground/60 mb-1">
                    {t.portal.portfolio.fractionPrice}
                  </p>
                  <p className="text-lg font-bold text-foreground tabular-nums">{item.fund.fractionPrice}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground/60 mb-1">
                    {t.portal.portfolio.currentValue}
                  </p>
                  <p className="text-lg font-bold text-foreground tabular-nums">{item.formattedValue}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground/60 mb-1">
                    {t.portal.portfolio.yield}
                  </p>
                  <p className="text-lg font-bold text-green-400 tabular-nums">{item.fund.yield}</p>
                </div>
              </div>

              {/* Toggle Properties */}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setExpandedFund(expandedFund === item.fundId ? null : item.fundId)}
                className="w-full text-muted-foreground hover:text-foreground hover:bg-secondary h-11"
              >
                <Building2 className="w-4 h-4 mr-2" />
                <span className="text-xs uppercase tracking-wider">
                  {item.fund.properties.length} {t.portal.portfolio.properties}
                </span>
                {expandedFund === item.fundId ? (
                  <ChevronUp className="w-4 h-4 ml-auto" />
                ) : (
                  <ChevronDown className="w-4 h-4 ml-auto" />
                )}
              </Button>
            </div>

            {/* Expandable Properties List */}
            {expandedFund === item.fundId && (
              <div className="border-t border-border bg-secondary/20">
                <div className="p-5 space-y-3">
                  {item.fund.properties.map((property) => (
                    <div key={property.id} className="p-4 bg-background/50 rounded-lg border border-border/50">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="text-base font-semibold text-foreground mb-1">{property.name}</h4>
                          <div className="flex items-center gap-1 text-muted-foreground/60 text-xs">
                            <MapPin className="w-3 h-3" />
                            {property.location}
                          </div>
                        </div>
                        <span className="text-green-400 text-base font-bold tabular-nums">{property.yield}</span>
                      </div>
                      <div className="grid grid-cols-3 gap-3">
                        <div>
                          <p className="text-[10px] uppercase tracking-widest text-muted-foreground/60 mb-0.5">
                            {t.portal.portfolio.propertyValue}
                          </p>
                          <p className="text-sm font-semibold text-foreground tabular-nums">{property.value}</p>
                        </div>
                        <div>
                          <p className="text-[10px] uppercase tracking-widest text-muted-foreground/60 mb-0.5">
                            {t.portal.portfolio.occupancy}
                          </p>
                          <p className="text-sm font-semibold text-foreground">{property.occupancy}</p>
                        </div>
                        <div>
                          <p className="text-[10px] uppercase tracking-widest text-muted-foreground/60 mb-0.5">
                            {t.portal.portfolio.size}
                          </p>
                          <p className="text-sm font-semibold text-foreground">{property.size}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  )
}
