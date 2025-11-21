"use client"

import { useState } from "react"
import { Upload, CheckCircle2 } from "lucide-react"

export function ResumeScorer() {
  const [uploaded, setUploaded] = useState(false)

  return (
    <div className="p-8">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-2 text-foreground">AI Resume Scorer</h2>
        <p className="text-muted-foreground mb-8">Gemini AI Analysis - Get instant feedback on your resume</p>

        {!uploaded ? (
          // Upload Zone
          <div
            onClick={() => setUploaded(true)}
            className="border-2 border-dashed border-primary rounded-lg p-12 text-center cursor-pointer hover:bg-primary hover:bg-opacity-5 transition-colors"
          >
            <Upload className="w-12 h-12 text-primary mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2 text-foreground">Upload your PDF Resume</h3>
            <p className="text-muted-foreground">for AI Analysis</p>
          </div>
        ) : (
          // Result Section
          <div className="space-y-8">
            {/* Score Ring */}
            <div className="flex justify-center">
              <div className="relative w-48 h-48">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="45"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="8"
                    className="text-muted"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="45"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="8"
                    strokeDasharray="212.058 282.743"
                    className="text-accent"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-5xl font-bold text-accent">78%</div>
                    <div className="text-sm text-muted-foreground">Match Score</div>
                  </div>
                </div>
              </div>
            </div>

            {/* AI Feedback */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-foreground">
                <CheckCircle2 className="w-5 h-5 text-accent" />
                Gemini Analysis
              </h3>
              <div className="bg-muted rounded p-4 font-mono text-sm text-foreground leading-relaxed">
                Strong project experience found. Your resume demonstrates solid technical skills and relevant
                experience.
                <br />
                <br />
                <span className="text-destructive font-semibold">Suggestions:</span> Consider adding 'Docker',
                'Kubernetes', and 'AWS' keywords to match the Job Description. Also, quantify your impact in previous
                projects (e.g., "Improved performance by 40%").
              </div>
            </div>

            {/* Action Button */}
            <div className="flex justify-center">
              <button
                onClick={() => setUploaded(false)}
                className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity"
              >
                Upload Another Resume
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
