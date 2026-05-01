"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileText, Download, Calendar } from "lucide-react"
import { useApp } from "@/lib/context"

export function PortalReports() {
  const { t } = useApp()

  const reports = [
    {
      name: "Q4 2025 Portfolio Statement",
      date: "5 januari 2026",
      type: t.portal.reports.reportTypes.statement,
      size: "2.4 MB",
    },
    {
      name: "Annual Tax Summary 2025",
      date: "3 januari 2026",
      type: t.portal.reports.reportTypes.tax,
      size: "1.8 MB",
    },
    {
      name: "Dividend Distribution Report",
      date: "15 december 2025",
      type: t.portal.reports.reportTypes.dividend,
      size: "845 KB",
    },
    {
      name: "Q3 2025 Portfolio Statement",
      date: "5 oktober 2025",
      type: t.portal.reports.reportTypes.statement,
      size: "2.1 MB",
    },
    {
      name: "Kontor Retail NL - Asset Report",
      date: "20 september 2025",
      type: t.portal.reports.reportTypes.fund,
      size: "5.2 MB",
    },
  ]

  return (
    <div className="p-4 md:p-6 space-y-8">
      <div>
        <p className="text-xs uppercase tracking-widest text-muted-foreground/60 mb-2">{t.portal.reports.subtitle}</p>
        <h1 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">{t.portal.reports.title}</h1>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Card className="bg-card border-border">
          <CardContent className="p-5">
            <Button className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold uppercase tracking-wider text-sm">
              <FileText className="w-4 h-4 mr-2" />
              {t.portal.reports.generateStatement}
            </Button>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-5">
            <Button
              variant="outline"
              className="w-full h-12 border-border text-muted-foreground hover:bg-secondary bg-transparent font-semibold uppercase tracking-wider text-sm"
            >
              <Calendar className="w-4 h-4 mr-2" />
              {t.portal.reports.customRange}
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-card border-border">
        <CardHeader className="pb-4 border-b border-border">
          <CardTitle className="text-xs uppercase tracking-widest text-muted-foreground/60 font-medium">
            {t.portal.reports.availableReports}
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y divide-border">
            {reports.map((report, i) => (
              <div key={i} className="flex items-center justify-between p-5 hover:bg-secondary/50 transition-colors">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-lg bg-secondary/50 border border-border/50 flex items-center justify-center flex-shrink-0">
                    <FileText className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-base font-semibold text-foreground mb-1">{report.name}</p>
                    <div className="flex items-center gap-3 text-[10px] uppercase tracking-widest text-muted-foreground/60">
                      <span>{report.date}</span>
                      <span className="text-muted-foreground/30">•</span>
                      <span>{report.size}</span>
                    </div>
                  </div>
                </div>
                <Button
                  size="sm"
                  variant="ghost"
                  className="text-muted-foreground hover:text-foreground hover:bg-secondary h-10 w-10 p-0"
                >
                  <Download className="w-5 h-5" />
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
