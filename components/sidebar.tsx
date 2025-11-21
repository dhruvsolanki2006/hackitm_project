"use client"

import { BarChart3, Briefcase, FileText, Bot, User, GraduationCap } from "lucide-react"

interface SidebarProps {
  currentView: string
  onViewChange: (view: any) => void
}

export function Sidebar({ currentView, onViewChange }: SidebarProps) {
  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: BarChart3 },
    { id: "drives", label: "Job Drives", icon: Briefcase },
    { id: "resume", label: "AI Resume Scorer", icon: FileText },
    { id: "interview", label: "Mock Interview Bot", icon: Bot },
    { id: "profile", label: "My Profile", icon: User },
  ]

  return (
    <aside className="w-64 bg-sidebar text-sidebar-foreground flex flex-col h-screen border-r border-sidebar-border">
      {/* Header */}
      <div className="p-6 border-b border-sidebar-border">
        <div className="flex items-center gap-2 mb-1">
          <div className="w-8 h-8 bg-sidebar-primary rounded-lg flex items-center justify-center">
            <GraduationCap className="w-5 h-5 text-sidebar-primary-foreground" />
          </div>
          <h1 className="text-xl font-bold">ITMBU Placement</h1>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = currentView === item.id
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? "bg-sidebar-primary text-sidebar-primary-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-sm font-medium">{item.label}</span>
            </button>
          )
        })}
      </nav>

      {/* User Profile Footer */}
      <div className="p-4 border-t border-sidebar-border">
        <div className="bg-sidebar-accent bg-opacity-20 rounded-lg p-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-sidebar-primary rounded-full flex items-center justify-center text-xs font-bold">
              AH
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold truncate">Abhay Haswani</p>
              <p className="text-xs text-sidebar-foreground opacity-75">B.Tech CSE</p>
            </div>
          </div>
        </div>
        <p className="text-xs text-sidebar-foreground opacity-50 mt-4 text-center">Team Virus Vanishes</p>
      </div>
    </aside>
  )
}
