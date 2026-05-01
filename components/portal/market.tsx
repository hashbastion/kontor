"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet"
import { TrendingUp, TrendingDown, ChevronRight, Building2 } from "lucide-react"
import { useApp } from "@/lib/context"
import { funds, type Fund } from "@/lib/data"

type Order = { price: number; quantity: number }
type OrderBook = { asks: Order[]; bids: Order[] }

const generateOrderBook = (basePrice: number): OrderBook => ({
  asks: [
    { price: Math.round(basePrice * 1.005), quantity: Math.floor(Math.random() * 150) + 50 },
    { price: Math.round(basePrice * 1.01), quantity: Math.floor(Math.random() * 100) + 30 },
    { price: Math.round(basePrice * 1.015), quantity: Math.floor(Math.random() * 200) + 80 },
  ],
  bids: [
    { price: Math.round(basePrice * 0.995), quantity: Math.floor(Math.random() * 150) + 50 },
    { price: Math.round(basePrice * 0.99), quantity: Math.floor(Math.random() * 100) + 30 },
    { price: Math.round(basePrice * 0.985), quantity: Math.floor(Math.random() * 200) + 80 },
  ],
})

export function PortalMarket() {
  const [selectedFund, setSelectedFund] = useState<Fund | null>(null)
  const [orderType, setOrderType] = useState<"buy" | "sell">("buy")
  const [limitPrice, setLimitPrice] = useState("")
  const [quantity, setQuantity] = useState("")
  const { t } = useApp()

  const orderBooks = useMemo(() => {
    return funds.reduce(
      (acc, fund) => {
        const basePrice = Number.parseFloat(fund.fractionPrice.replace(/[€,]/g, ""))
        acc[fund.id] = generateOrderBook(basePrice)
        return acc
      },
      {} as Record<string, OrderBook>,
    )
  }, [])

  return (
    <div className="p-4 md:p-6 space-y-8">
      <div>
        <p className="text-xs uppercase tracking-widest text-muted-foreground/60 mb-2">{t.portal.market.subtitle}</p>
        <h1 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">{t.portal.market.title}</h1>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="bg-card border-border">
          <CardContent className="p-5">
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground/60 mb-2">
              {t.portal.market.stats.volume}
            </p>
            <p className="text-2xl font-bold text-foreground tabular-nums">€2.4M</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-5">
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground/60 mb-2">
              {t.portal.market.stats.activeOrders}
            </p>
            <p className="text-2xl font-bold text-foreground tabular-nums">847</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-5">
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground/60 mb-2">
              {t.portal.market.stats.tradesToday}
            </p>
            <p className="text-2xl font-bold text-foreground tabular-nums">156</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-5">
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground/60 mb-2">
              {t.portal.market.stats.listedFunds}
            </p>
            <p className="text-2xl font-bold text-foreground">{funds.length}</p>
          </CardContent>
        </Card>
      </div>

      {/* Fund List */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-4 border-b border-border">
          <CardTitle className="text-xs uppercase tracking-widest text-muted-foreground/60 font-medium">
            {t.portal.market.availableFunds}
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y divide-border">
            {funds.map((fund) => {
              const book = orderBooks[fund.id]
              const lowestAsk = Math.min(...book.asks.map((a) => a.price))
              const highestBid = Math.max(...book.bids.map((b) => b.price))

              return (
                <button
                  key={fund.id}
                  onClick={() => setSelectedFund(fund)}
                  className="w-full flex items-center justify-between p-5 hover:bg-secondary/50 transition-colors text-left"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-base font-bold text-foreground">{fund.name}</span>
                      <Badge
                        variant="outline"
                        className="text-[10px] uppercase bg-secondary border-border text-muted-foreground"
                      >
                        {fund.type}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground/60 mb-3">
                      <span className="uppercase tracking-wider">
                        {t.portal.market.vol}: {fund.volume}
                      </span>
                      <span className="flex items-center gap-1 uppercase tracking-wider">
                        <Building2 className="w-3 h-3" />
                        {fund.properties.length} {t.portal.market.properties.toLowerCase()}
                      </span>
                    </div>
                    <div className="flex items-center gap-6 text-sm">
                      <span className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-green-500" />
                        <span className="text-[10px] uppercase tracking-wider text-muted-foreground/60">
                          {book.bids.length} {t.portal.market.bids}
                        </span>
                        <span className="text-green-400 font-bold tabular-nums">€{highestBid}</span>
                      </span>
                      <span className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-red-500" />
                        <span className="text-[10px] uppercase tracking-wider text-muted-foreground/60">
                          {book.asks.length} {t.portal.market.asks}
                        </span>
                        <span className="text-red-400 font-bold tabular-nums">€{lowestAsk}</span>
                      </span>
                    </div>
                  </div>
                  <div className="text-right mr-4">
                    <p className="text-xl font-bold text-foreground tabular-nums">{fund.fractionPrice}</p>
                    <p
                      className={`text-sm font-semibold flex items-center justify-end gap-1 ${
                        fund.change.startsWith("+") ? "text-green-400" : "text-red-400"
                      }`}
                    >
                      {fund.change.startsWith("+") ? (
                        <TrendingUp className="w-4 h-4" />
                      ) : (
                        <TrendingDown className="w-4 h-4" />
                      )}
                      {fund.change}
                    </p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground/40" />
                </button>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Trade Drawer */}
      <Sheet open={!!selectedFund} onOpenChange={() => setSelectedFund(null)}>
        <SheetContent side="bottom" className="dark bg-card border-border h-[85vh] rounded-t-2xl p-0">
          {selectedFund && (
            <div className="flex flex-col h-full">
              <SheetHeader className="text-left px-6 pt-6 pb-5 border-b border-border flex-shrink-0">
                <SheetTitle className="text-xl font-bold text-foreground">{selectedFund.name}</SheetTitle>
                <SheetDescription className="text-sm text-muted-foreground/80">
                  Last: <span className="font-semibold text-foreground">{selectedFund.fractionPrice}</span> •{" "}
                  <span className={selectedFund.change.startsWith("+") ? "text-green-400" : "text-red-400"}>
                    {selectedFund.change}
                  </span>
                </SheetDescription>
              </SheetHeader>

              <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
                <div className="grid grid-cols-3 gap-4 p-5 bg-secondary/30 rounded-lg border border-border/50">
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-muted-foreground/60 mb-1">
                      {t.portal.market.totalAUM}
                    </p>
                    <p className="text-lg font-bold text-foreground tabular-nums">{selectedFund.totalAUM}</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-muted-foreground/60 mb-1">
                      {t.portal.portfolio.yield}
                    </p>
                    <p className="text-lg font-bold text-green-400 tabular-nums">{selectedFund.yield}</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-muted-foreground/60 mb-1">
                      {t.portal.market.properties}
                    </p>
                    <p className="text-lg font-bold text-foreground">{selectedFund.properties.length}</p>
                  </div>
                </div>

                {/* Order Book */}
                <div>
                  <h4 className="text-xs uppercase tracking-widest text-muted-foreground/60 font-medium mb-4">
                    {t.portal.market.orderBook}
                  </h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-muted-foreground/60 mb-3">
                        {t.portal.market.asks}
                      </p>
                      <div className="space-y-2">
                        {orderBooks[selectedFund.id].asks.map((ask, i) => (
                          <div
                            key={i}
                            className="flex justify-between text-sm p-3 bg-red-500/10 rounded-lg border border-red-500/20"
                          >
                            <span className="text-red-400 font-bold tabular-nums">€{ask.price}</span>
                            <span className="text-muted-foreground/80 tabular-nums">{ask.quantity}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-muted-foreground/60 mb-3">
                        {t.portal.market.bids}
                      </p>
                      <div className="space-y-2">
                        {orderBooks[selectedFund.id].bids.map((bid, i) => (
                          <div
                            key={i}
                            className="flex justify-between text-sm p-3 bg-green-500/10 rounded-lg border border-green-500/20"
                          >
                            <span className="text-green-400 font-bold tabular-nums">€{bid.price}</span>
                            <span className="text-muted-foreground/80 tabular-nums">{bid.quantity}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Order Form */}
                <div>
                  <h4 className="text-xs uppercase tracking-widest text-muted-foreground/60 font-medium mb-4">
                    {t.portal.market.placeOrder}
                  </h4>
                  <div className="flex gap-2 mb-5">
                    <Button
                      onClick={() => setOrderType("buy")}
                      className={`flex-1 h-12 font-bold uppercase tracking-wider ${
                        orderType === "buy"
                          ? "bg-green-600 hover:bg-green-700 text-white"
                          : "bg-secondary text-muted-foreground hover:bg-secondary/80"
                      }`}
                    >
                      {t.portal.market.buy}
                    </Button>
                    <Button
                      onClick={() => setOrderType("sell")}
                      className={`flex-1 h-12 font-bold uppercase tracking-wider ${
                        orderType === "sell"
                          ? "bg-red-600 hover:bg-red-700 text-white"
                          : "bg-secondary text-muted-foreground hover:bg-secondary/80"
                      }`}
                    >
                      {t.portal.market.sell}
                    </Button>
                  </div>
                  <div className="space-y-5">
                    <div>
                      <label className="text-[10px] uppercase tracking-widest text-muted-foreground/60 mb-2 block">
                        {t.portal.market.limitPrice}
                      </label>
                      <Input
                        type="number"
                        placeholder={t.portal.market.enterPrice}
                        value={limitPrice}
                        onChange={(e) => setLimitPrice(e.target.value)}
                        className="h-12 bg-secondary border-border text-foreground text-base font-medium placeholder:text-muted-foreground/40"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase tracking-widest text-muted-foreground/60 mb-2 block">
                        {t.portal.market.quantity}
                      </label>
                      <Input
                        type="number"
                        placeholder={t.portal.market.enterQuantity}
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                        className="h-12 bg-secondary border-border text-foreground text-base font-medium placeholder:text-muted-foreground/40"
                      />
                    </div>
                    {limitPrice && quantity && (
                      <div className="p-4 bg-secondary/30 rounded-lg border border-border/50">
                        <div className="flex justify-between items-center">
                          <span className="text-[10px] uppercase tracking-widest text-muted-foreground/60">
                            {t.portal.market.orderTotal}
                          </span>
                          <span className="text-xl font-bold text-foreground tabular-nums">
                            €{(Number.parseFloat(limitPrice) * Number.parseFloat(quantity)).toLocaleString()}
                          </span>
                        </div>
                      </div>
                    )}
                    <Button
                      className={`w-full h-12 font-bold uppercase tracking-wider ${
                        orderType === "buy" ? "bg-green-600 hover:bg-green-700" : "bg-red-600 hover:bg-red-700"
                      } text-white`}
                    >
                      {t.portal.market.placeOrderButton}{" "}
                      {orderType === "buy" ? t.portal.market.buy : t.portal.market.sell}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </SheetContent>
      </Sheet>
    </div>
  )
}
