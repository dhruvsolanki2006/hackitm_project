"use client"

import { Mail, Phone, MapPin, GraduationCap } from "lucide-react"

export function MyProfile() {
  return (
    <div className="p-8 max-w-4xl">
      <h2 className="text-3xl font-bold mb-8 text-foreground">My Profile</h2>

      {/* Profile Header */}
      <div className="bg-card border border-border rounded-lg p-8 mb-8">
        <div className="flex items-start gap-6">
          <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center text-2xl font-bold text-primary-foreground">
            AH
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-foreground">Abhay Haswani</h1>
            <p className="text-lg text-accent font-semibold mb-4">B.Tech Computer Science & Engineering</p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Mail className="w-4 h-4" />
                abhay.haswani@itmbu.edu.in
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Phone className="w-4 h-4" />
                +91 98765 43210
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="w-4 h-4" />
                India
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Academic Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-foreground">
            <GraduationCap className="w-5 h-5 text-primary" />
            Academic Details
          </h3>
          <div className="space-y-3 text-sm">
            <div>
              <p className="text-muted-foreground">Current CGPA</p>
              <p className="text-xl font-bold text-foreground">8.5</p>
            </div>
            <div>
              <p className="text-muted-foreground">Semester</p>
              <p className="text-lg font-semibold text-foreground">8th Semester</p>
            </div>
            <div>
              <p className="text-muted-foreground">Expected Graduation</p>
              <p className="text-lg font-semibold text-foreground">May 2025</p>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4 text-foreground">Skills</h3>
          <div className="space-y-2">
            {["Java", "Python", "React", "Node.js", "SQL", "AWS"].map((skill) => (
              <span
                key={skill}
                className="inline-block px-3 py-1 bg-primary text-primary-foreground rounded-full text-xs font-medium mr-2 mb-2"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
