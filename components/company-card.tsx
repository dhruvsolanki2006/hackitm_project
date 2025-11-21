"use client"

import { Calendar } from "lucide-react"

interface CompanyCardProps {
  name: string
  role: string
  ctc: string
  deadline: string
  eligible: boolean
  reason?: string
}

export function CompanyCard({ name, role, ctc, deadline, eligible, reason }: CompanyCardProps) {
  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("en-IN", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  }

  return (
    <div className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
      {/* Logo Placeholder */}
      <div className="w-12 h-12 bg-primary bg-opacity-10 rounded-lg mb-4 flex items-center justify-center">
        <span className="text-sm font-bold text-primary">{name.substring(0, 2)}</span>
      </div>

      {/* Company Info */}
      <h3 className="text-lg font-bold text-foreground mb-1">{name}</h3>
      <p className="text-sm text-muted-foreground mb-4">{role}</p>

      {/* CTC */}
      <div className="mb-4 p-3 bg-muted rounded">
        <p className="text-xs text-muted-foreground">Package</p>
        <p className="text-lg font-bold text-foreground">{ctc}</p>
      </div>

      {/* Deadline */}
      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-4">
        <Calendar className="w-4 h-4" />
        <span>Deadline: {formatDate(deadline)}</span>
      </div>

      {/* Eligibility Badge */}
      <div className="pt-4 border-t border-border">
        {eligible ? (
          <span className="inline-block px-3 py-1 bg-accent bg-opacity-10 text-accent text-xs font-semibold rounded-full">
            ✓ Eligible
          </span>
        ) : (
          <div>
            <span className="inline-block px-3 py-1 bg-muted text-muted-foreground text-xs font-semibold rounded-full mb-2">
              ✗ Not Eligible
            </span>
            {reason && <p className="text-xs text-destructive">{reason}</p>}
          </div>
        )}
      </div>
    </div>
  )
}
