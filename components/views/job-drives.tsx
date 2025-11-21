"use client"

import { CompanyCard } from "@/components/company-card"

export function JobDrives() {
  const allDrives = [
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
    {
      name: "Infosys",
      role: "Senior Software Engineer",
      ctc: "8.5 LPA",
      deadline: "2024-12-25",
      eligible: true,
    },
  ]

  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold mb-2 text-foreground">Job Drives</h2>
      <p className="text-muted-foreground mb-8">Browse all available company drives and opportunities.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {allDrives.map((drive, idx) => (
          <CompanyCard key={idx} {...drive} />
        ))}
      </div>
    </div>
  )
}
