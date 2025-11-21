"use client"

import { TrendingUp, BookOpen, Calendar } from "lucide-react"
import { StatCard } from "@/components/stat-card"
import { CompanyCard } from "@/components/company-card"

export function Dashboard() {
  const stats = [
    { label: "Current CGPA", value: "8.5", icon: TrendingUp, trend: "up" },
    { label: "Applications Sent", value: "12", icon: BookOpen, trend: null },
    { label: "Interviews Scheduled", value: "2", icon: Calendar, trend: null },
  ]

  const companies = [
    {
      name: "Google",
      role: "SDE-1",
      ctc: "25 LPA",
      deadline: "2024-12-15",
      eligible: true,
    },
    {
      name: "Microsoft",
      role: "Software Engineer",
      ctc: "42 LPA",
      deadline: "2024-12-20",
      eligible: false,
      reason: "CGPA < 9.0",
    },
    {
      name: "TCS",
      role: "System Software Engineer",
      ctc: "7 LPA",
      deadline: "2024-12-10",
      eligible: true,
    },
  ]

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold text-foreground mb-2">Dashboard</h2>
        <p className="text-muted-foreground">Welcome back, Abhay! Here's your placement overview.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, idx) => (
          <StatCard key={idx} {...stat} />
        ))}
      </div>

      {/* Upcoming Drives */}
      <div>
        <h3 className="text-2xl font-bold mb-6 text-foreground">Upcoming Drives</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {companies.map((company, idx) => (
            <CompanyCard key={idx} {...company} />
          ))}
        </div>
      </div>
    </div>
  )
}
