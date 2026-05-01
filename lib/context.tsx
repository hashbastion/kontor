"use client"

import { createContext, useContext, useState, type ReactNode } from "react"
import { translations, type Language, type Translations } from "./translations"

type User = {
  id: string
  name: string
  email: string
  kycStatus: "pending" | "verified"
  role: "investor" | "admin"
}

type AppContextType = {
  user: User | null
  users: User[]
  setUser: (user: User | null) => void
  updateUserKYC: (userId: string, status: "pending" | "verified") => void
  login: (email: string, role: "investor" | "admin") => void
  logout: () => void
  bypassKYC: () => void
  language: Language
  setLanguage: (lang: Language) => void
  t: Translations
}

const AppContext = createContext<AppContextType | undefined>(undefined)

const initialUsers: User[] = [
  { id: "1", name: "Marcus van der Berg", email: "marcus@example.com", kycStatus: "pending", role: "investor" },
  { id: "2", name: "Sophie Jansen", email: "sophie@example.com", kycStatus: "verified", role: "investor" },
  { id: "3", name: "Thomas de Vries", email: "thomas@example.com", kycStatus: "pending", role: "investor" },
]

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [users, setUsers] = useState<User[]>(initialUsers)
  const [language, setLanguage] = useState<Language>("nl")

  const t = translations[language]

  const login = (email: string, role: "investor" | "admin") => {
    if (role === "admin") {
      setUser({ id: "admin", name: "Admin", email, kycStatus: "verified", role: "admin" })
    } else {
      const existingUser = users.find((u) => u.email === email)
      if (existingUser) {
        setUser(existingUser)
      } else {
        const newUser: User = {
          id: Date.now().toString(),
          name: email.split("@")[0],
          email,
          kycStatus: "pending",
          role: "investor",
        }
        setUsers((prev) => [...prev, newUser])
        setUser(newUser)
      }
    }
  }

  const logout = () => setUser(null)

  const bypassKYC = () => {
    if (user) {
      const updatedUser = { ...user, kycStatus: "verified" as const }
      setUser(updatedUser)
      setUsers((prev) => prev.map((u) => (u.id === user.id ? updatedUser : u)))
    }
  }

  const updateUserKYC = (userId: string, status: "pending" | "verified") => {
    setUsers((prev) => prev.map((u) => (u.id === userId ? { ...u, kycStatus: status } : u)))
    if (user?.id === userId) {
      setUser({ ...user, kycStatus: status })
    }
  }

  return (
    <AppContext.Provider
      value={{ user, users, setUser, updateUserKYC, login, logout, bypassKYC, language, setLanguage, t }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) throw new Error("useApp must be used within AppProvider")
  return context
}
