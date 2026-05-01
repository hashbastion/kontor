"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useApp } from "@/lib/context"
import { useRouter } from "next/navigation"
import { Shield, Upload, CheckCircle, ArrowLeft, FileText, User } from "lucide-react"

export function KYCGateway() {
  const { bypassKYC, logout, t } = useApp()
  const router = useRouter()

  const steps = [
    { icon: User, label: t.kyc.steps.personalInfo, status: "complete" },
    { icon: FileText, label: t.kyc.steps.documentUpload, status: "pending" },
    { icon: CheckCircle, label: t.kyc.steps.reviewApproval, status: "pending" },
  ]

  return (
    <div className="dark min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <button
            onClick={() => {
              logout()
              router.push("/")
            }}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">{t.kyc.backToHome}</span>
          </button>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">K</span>
            </div>
            <span className="font-semibold tracking-tight">Kontor</span>
          </div>
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-primary" />
            <span className="font-medium text-sm">{t.kyc.secureVerification}</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-4 py-12 md:py-20">
        <div className="max-w-lg mx-auto">
          {/* Status Card */}
          <Card className="bg-card border-border mb-6">
            <CardHeader className="text-center pb-4">
              <div className="w-16 h-16 rounded-full bg-amber-500/10 flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-amber-500" />
              </div>
              <CardTitle className="text-xl text-foreground">{t.kyc.title}</CardTitle>
              <CardDescription className="text-muted-foreground">{t.kyc.subtitle}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="bg-muted/50 rounded-lg p-4 mb-6">
                <p className="text-sm text-muted-foreground text-center leading-relaxed">{t.kyc.infoText}</p>
              </div>

              {/* Verification Steps */}
              <div className="space-y-3 mb-6">
                {steps.map((step, i) => (
                  <div
                    key={i}
                    className={`flex items-center gap-3 p-3 rounded-lg ${
                      step.status === "complete"
                        ? "bg-green-500/10 border border-green-500/20"
                        : "bg-muted/30 border border-border"
                    }`}
                  >
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        step.status === "complete" ? "bg-green-500/20" : "bg-muted"
                      }`}
                    >
                      <step.icon
                        className={`w-4 h-4 ${step.status === "complete" ? "text-green-400" : "text-muted-foreground"}`}
                      />
                    </div>
                    <span className={`text-sm ${step.status === "complete" ? "text-green-400" : "text-foreground"}`}>
                      {step.label}
                    </span>
                    {step.status === "complete" && <CheckCircle className="w-4 h-4 text-green-400 ml-auto" />}
                  </div>
                ))}
              </div>

              {/* Upload Zone Placeholder */}
              <div className="border-2 border-dashed border-border rounded-lg p-8 text-center mb-6 opacity-60 cursor-not-allowed">
                <Upload className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
                <p className="text-sm text-muted-foreground mb-1">{t.kyc.uploadZone.title}</p>
                <p className="text-xs text-muted-foreground/70">{t.kyc.uploadZone.subtitle}</p>
              </div>

              <Button disabled className="w-full h-12 bg-muted text-muted-foreground cursor-not-allowed">
                {t.kyc.submitButton}
              </Button>
            </CardContent>
          </Card>

          {/* Dev Controls */}
          <Card className="bg-amber-500/10 border-amber-500/30">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded bg-amber-500/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-amber-400 text-xs font-bold">DEV</span>
                </div>
                <div className="flex-1">
                  <p className="text-sm text-amber-200 mb-3">{t.kyc.devMode}</p>
                  <Button
                    onClick={bypassKYC}
                    className="w-full h-12 bg-amber-500 hover:bg-amber-600 text-amber-950 font-medium"
                  >
                    {t.kyc.bypassButton}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
