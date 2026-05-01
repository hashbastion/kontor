"use client"

import { useApp } from "@/lib/context"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { KYCGateway } from "@/components/kyc-gateway"
import { ClientPortal } from "@/components/client-portal"

export default function PortalPage() {
  const { user } = useApp()
  const router = useRouter()

  useEffect(() => {
    if (!user) {
      router.push("/")
    }
  }, [user, router])

  if (!user) return null

  if (user.kycStatus === "pending") {
    return <KYCGateway />
  }

  return <ClientPortal />
}
