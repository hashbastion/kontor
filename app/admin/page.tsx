"use client"

import { useApp } from "@/lib/context"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import {
  Menu,
  Users,
  Layers,
  BarChart3,
  Settings,
  LogOut,
  CheckCircle,
  Clock,
  Shield,
  Building2,
  TrendingUp,
  MapPin,
} from "lucide-react"
import { funds } from "@/lib/data"

export default function AdminPage() {
  const { user, users, updateUserKYC, logout, t } = useApp()
  const router = useRouter()
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState<"clients" | "funds" | "analytics" | "settings">("clients")
  const [expandedFund, setExpandedFund] = useState<string | null>(null)

  useEffect(() => {
    if (!user || user.role !== "admin") {
      router.push("/")
    }
  }, [user, router])

  if (!user || user.role !== "admin") return null

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  const menuItems = [
    { id: "clients" as const, label: t.admin.menuItems.clients, icon: Users },
    { id: "funds" as const, label: t.admin.menuItems.funds, icon: Layers },
    { id: "analytics" as const, label: t.admin.menuItems.analytics, icon: BarChart3 },
    { id: "settings" as const, label: t.admin.menuItems.settings, icon: Settings },
  ]

  const pendingCount = users.filter((u) => u.kycStatus === "pending").length
  const verifiedCount = users.filter((u) => u.kycStatus === "verified").length
  const totalProperties = funds.reduce((sum, f) => sum + f.properties.length, 0)
  const totalAUM = funds.reduce((sum, f) => sum + Number.parseFloat(f.totalAUM.replace(/[€M,]/g, "")), 0)

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-100">
      {/* Header */}
      <header className="border-b border-slate-800 bg-[#0f172a]/95 backdrop-blur-sm sticky top-0 z-50">
        <div className="px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMenuOpen(true)}
              className="md:hidden p-2 hover:bg-slate-800 rounded-lg transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <span className="font-semibold">{t.admin.title}</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-slate-400 hidden md:block">{user.email}</span>
            <button onClick={handleLogout} className="text-slate-400 hover:text-white transition-colors">
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Desktop Sidebar */}
        <aside className="hidden md:block w-64 border-r border-slate-800 min-h-[calc(100vh-65px)] p-4">
          <nav className="space-y-1">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-colors ${
                  activeSection === item.id
                    ? "bg-[#1e293b] text-white"
                    : "text-slate-400 hover:text-white hover:bg-slate-800/50"
                }`}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
                {item.id === "clients" && pendingCount > 0 && (
                  <Badge className="ml-auto bg-amber-500/20 text-amber-400 border-0">{pendingCount}</Badge>
                )}
              </button>
            ))}
          </nav>
        </aside>

        {/* Mobile Menu */}
        <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
          <SheetContent side="left" className="bg-[#1e293b] border-slate-700 w-72">
            <SheetHeader className="text-left">
              <SheetTitle className="text-white">{t.admin.menu}</SheetTitle>
            </SheetHeader>
            <nav className="mt-6 space-y-1">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveSection(item.id)
                    setMenuOpen(false)
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-colors ${
                    activeSection === item.id
                      ? "bg-slate-700 text-white"
                      : "text-slate-400 hover:text-white hover:bg-slate-700/50"
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  {item.label}
                  {item.id === "clients" && pendingCount > 0 && (
                    <Badge className="ml-auto bg-amber-500/20 text-amber-400 border-0">{pendingCount}</Badge>
                  )}
                </button>
              ))}
            </nav>
          </SheetContent>
        </Sheet>

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-6">
          {activeSection === "clients" && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-semibold text-white mb-1">{t.admin.clients.title}</h1>
                <p className="text-slate-400 text-sm">{t.admin.clients.subtitle}</p>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <Card className="bg-[#1e293b] border-slate-700">
                  <CardContent className="p-4 text-center">
                    <p className="text-xs text-slate-400 mb-1">{t.admin.clients.totalClients}</p>
                    <p className="text-2xl font-bold text-white">{users.length}</p>
                  </CardContent>
                </Card>
                <Card className="bg-[#1e293b] border-slate-700">
                  <CardContent className="p-4 text-center">
                    <p className="text-xs text-slate-400 mb-1">{t.admin.clients.verified}</p>
                    <p className="text-2xl font-bold text-green-400">{verifiedCount}</p>
                  </CardContent>
                </Card>
                <Card className="bg-[#1e293b] border-slate-700">
                  <CardContent className="p-4 text-center">
                    <p className="text-xs text-slate-400 mb-1">{t.admin.clients.pending}</p>
                    <p className="text-2xl font-bold text-amber-400">{pendingCount}</p>
                  </CardContent>
                </Card>
              </div>

              <Card className="bg-[#1e293b] border-slate-700">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base font-medium text-white">{t.admin.clients.allClients}</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="md:hidden divide-y divide-slate-700">
                    {users.map((client) => (
                      <div key={client.id} className="p-4">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <p className="font-medium text-white">{client.name}</p>
                            <p className="text-xs text-slate-400">{client.email}</p>
                          </div>
                          <Badge
                            className={`${
                              client.kycStatus === "verified"
                                ? "bg-green-500/20 text-green-400"
                                : "bg-amber-500/20 text-amber-400"
                            } border-0`}
                          >
                            {client.kycStatus === "verified" ? (
                              <CheckCircle className="w-3 h-3 mr-1" />
                            ) : (
                              <Clock className="w-3 h-3 mr-1" />
                            )}
                            {client.kycStatus === "verified" ? t.admin.clients.verified : t.admin.clients.pending}
                          </Badge>
                        </div>
                        <Button
                          size="sm"
                          onClick={() =>
                            updateUserKYC(client.id, client.kycStatus === "verified" ? "pending" : "verified")
                          }
                          className={`w-full h-10 mt-2 ${
                            client.kycStatus === "verified"
                              ? "bg-slate-700 hover:bg-slate-600 text-slate-300"
                              : "bg-green-600 hover:bg-green-700 text-white"
                          }`}
                        >
                          {client.kycStatus === "verified" ? t.admin.clients.revokeKYC : t.admin.clients.approveKYC}
                        </Button>
                      </div>
                    ))}
                  </div>

                  <div className="hidden md:block overflow-x-auto">
                    <table className="w-full">
                      <thead className="border-b border-slate-700">
                        <tr className="text-left text-xs text-slate-400 uppercase tracking-wider">
                          <th className="px-4 py-3 font-medium">{t.admin.clients.name}</th>
                          <th className="px-4 py-3 font-medium">{t.admin.clients.email}</th>
                          <th className="px-4 py-3 font-medium">{t.admin.clients.kycStatus}</th>
                          <th className="px-4 py-3 font-medium text-right">{t.admin.clients.action}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-700">
                        {users.map((client) => (
                          <tr key={client.id} className="hover:bg-slate-800/50 transition-colors">
                            <td className="px-4 py-4 text-white font-medium">{client.name}</td>
                            <td className="px-4 py-4 text-slate-400">{client.email}</td>
                            <td className="px-4 py-4">
                              <Badge
                                className={`${
                                  client.kycStatus === "verified"
                                    ? "bg-green-500/20 text-green-400"
                                    : "bg-amber-500/20 text-amber-400"
                                } border-0`}
                              >
                                {client.kycStatus === "verified" ? (
                                  <CheckCircle className="w-3 h-3 mr-1" />
                                ) : (
                                  <Clock className="w-3 h-3 mr-1" />
                                )}
                                {client.kycStatus === "verified" ? t.admin.clients.verified : t.admin.clients.pending}
                              </Badge>
                            </td>
                            <td className="px-4 py-4 text-right">
                              <Button
                                size="sm"
                                onClick={() =>
                                  updateUserKYC(client.id, client.kycStatus === "verified" ? "pending" : "verified")
                                }
                                className={`${
                                  client.kycStatus === "verified"
                                    ? "bg-slate-700 hover:bg-slate-600 text-slate-300"
                                    : "bg-green-600 hover:bg-green-700 text-white"
                                }`}
                              >
                                {client.kycStatus === "verified" ? t.admin.clients.revoke : t.admin.clients.approve}
                              </Button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeSection === "funds" && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-semibold text-white mb-1">{t.admin.funds.title}</h1>
                <p className="text-slate-400 text-sm">{t.admin.funds.subtitle}</p>
              </div>

              {/* Fund Stats */}
              <div className="grid grid-cols-3 gap-4">
                <Card className="bg-[#1e293b] border-slate-700">
                  <CardContent className="p-4 text-center">
                    <p className="text-xs text-slate-400 mb-1">{t.admin.funds.totalFunds}</p>
                    <p className="text-2xl font-bold text-white">{funds.length}</p>
                  </CardContent>
                </Card>
                <Card className="bg-[#1e293b] border-slate-700">
                  <CardContent className="p-4 text-center">
                    <p className="text-xs text-slate-400 mb-1">{t.admin.funds.totalAUM}</p>
                    <p className="text-2xl font-bold text-green-400">€{totalAUM.toFixed(1)}M</p>
                  </CardContent>
                </Card>
                <Card className="bg-[#1e293b] border-slate-700">
                  <CardContent className="p-4 text-center">
                    <p className="text-xs text-slate-400 mb-1">{t.admin.funds.totalProperties}</p>
                    <p className="text-2xl font-bold text-white">{totalProperties}</p>
                  </CardContent>
                </Card>
              </div>

              {/* Fund Cards */}
              <div className="space-y-4">
                {funds.map((fund) => (
                  <Card key={fund.id} className="bg-[#1e293b] border-slate-700 overflow-hidden">
                    <div className="p-4">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-semibold text-white">{fund.name}</h3>
                            <Badge variant="outline" className="bg-slate-800 border-slate-600 text-slate-300">
                              {fund.type}
                            </Badge>
                          </div>
                          <p className="text-sm text-slate-400">{fund.description}</p>
                        </div>
                        <div className="flex items-center gap-1">
                          <TrendingUp
                            className={`w-4 h-4 ${fund.change.startsWith("+") ? "text-green-400" : "text-red-400"}`}
                          />
                          <span
                            className={`text-sm font-medium ${fund.change.startsWith("+") ? "text-green-400" : "text-red-400"}`}
                          >
                            {fund.change}
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                        <div>
                          <p className="text-slate-500 text-xs mb-0.5">{t.admin.funds.totalAUM}</p>
                          <p className="text-white font-medium">{fund.totalAUM}</p>
                        </div>
                        <div>
                          <p className="text-slate-500 text-xs mb-0.5">Token Price</p>
                          <p className="text-white font-medium">{fund.tokenPrice}</p>
                        </div>
                        <div>
                          <p className="text-slate-500 text-xs mb-0.5">{t.admin.funds.performance}</p>
                          <p className="text-green-400 font-medium">{fund.yield}</p>
                        </div>
                        <div>
                          <p className="text-slate-500 text-xs mb-0.5">{t.admin.funds.totalProperties}</p>
                          <p className="text-white font-medium">{fund.properties.length}</p>
                        </div>
                      </div>

                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setExpandedFund(expandedFund === fund.id ? null : fund.id)}
                        className="w-full text-slate-400 hover:text-white hover:bg-slate-800"
                      >
                        <Building2 className="w-4 h-4 mr-2" />
                        {t.admin.funds.viewProperties}
                      </Button>
                    </div>

                    {expandedFund === fund.id && (
                      <div className="border-t border-slate-700 bg-slate-800/30 p-4 space-y-3">
                        {fund.properties.map((property) => (
                          <div key={property.id} className="p-3 bg-slate-800/50 rounded-lg">
                            <div className="flex items-start justify-between mb-2">
                              <div>
                                <h4 className="text-sm font-medium text-white">{property.name}</h4>
                                <div className="flex items-center gap-1 text-slate-400 text-xs">
                                  <MapPin className="w-3 h-3" />
                                  {property.location}
                                </div>
                              </div>
                              <span className="text-green-400 text-sm font-medium">{property.yield}</span>
                            </div>
                            <div className="grid grid-cols-4 gap-2 text-xs">
                              <div>
                                <p className="text-slate-500">Value</p>
                                <p className="text-white">{property.value}</p>
                              </div>
                              <div>
                                <p className="text-slate-500">Occupancy</p>
                                <p className="text-white">{property.occupancy}</p>
                              </div>
                              <div>
                                <p className="text-slate-500">Size</p>
                                <p className="text-white">{property.size}</p>
                              </div>
                              <div>
                                <p className="text-slate-500">Acquired</p>
                                <p className="text-white">{property.acquired}</p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </Card>
                ))}
              </div>
            </div>
          )}

          {activeSection === "analytics" && (
            <div className="space-y-6">
              <h1 className="text-2xl font-semibold text-white">{t.admin.menuItems.analytics}</h1>
              <Card className="bg-[#1e293b] border-slate-700">
                <CardContent className="p-8 text-center">
                  <BarChart3 className="w-12 h-12 text-slate-600 mx-auto mb-3" />
                  <p className="text-slate-400">{t.admin.analyticsDashboard}</p>
                </CardContent>
              </Card>
            </div>
          )}

          {activeSection === "settings" && (
            <div className="space-y-6">
              <h1 className="text-2xl font-semibold text-white">{t.admin.menuItems.settings}</h1>
              <Card className="bg-[#1e293b] border-slate-700">
                <CardContent className="p-8 text-center">
                  <Settings className="w-12 h-12 text-slate-600 mx-auto mb-3" />
                  <p className="text-slate-400">{t.admin.settingsPanel}</p>
                </CardContent>
              </Card>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
