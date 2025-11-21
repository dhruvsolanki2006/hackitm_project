"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Dashboard } from "@/components/views/dashboard"
import { JobDrives } from "@/components/views/job-drives"
import { ResumeScorer } from "@/components/views/resume-scorer"
import { InterviewBot } from "@/components/views/interview-bot"
import { MyProfile } from "@/components/views/my-profile"

type ViewType = "dashboard" | "drives" | "resume" | "interview" | "profile"

export default function Page() {
  const [currentView, setCurrentView] = useState<ViewType>("dashboard")

  const renderView = () => {
    switch (currentView) {
      case "drives":
        return <JobDrives />
      case "resume":
        return <ResumeScorer />
      case "interview":
        return <InterviewBot />
      case "profile":
        return <MyProfile />
      default:
        return <Dashboard />
    }
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar currentView={currentView} onViewChange={setCurrentView} />
      <main className="flex-1 overflow-auto">{renderView()}</main>
    </div>
  )
}
