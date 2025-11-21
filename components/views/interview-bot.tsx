"use client"

import { useState } from "react"
import { Send, BotIcon } from "lucide-react"

export function InterviewBot() {
  const [messages, setMessages] = useState([
    {
      type: "bot" as const,
      text: "Hello! I am your AI Interviewer powered by Llama 3 Model. Let's practice for the Java Developer role. Tell me about the difference between an Interface and an Abstract class.",
    },
  ])
  const [input, setInput] = useState("")

  const handleSend = () => {
    if (!input.trim()) return

    setMessages((prev) => [...prev, { type: "user" as const, text: input }])

    // Simulate bot response
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          type: "bot" as const,
          text: "Great answer! Interfaces define contracts, while abstract classes can have implementation. Let's dive deeper - can you explain when you'd use each?",
        },
      ])
    }, 500)

    setInput("")
  }

  return (
    <div className="p-8 h-full flex flex-col max-w-4xl mx-auto w-full">
      <div className="mb-6">
        <h2 className="text-3xl font-bold mb-2 text-foreground">Mock Interview Bot</h2>
        <p className="text-muted-foreground flex items-center gap-2">
          <BotIcon className="w-4 h-4" />
          Ollama Mock Interviewer - Llama 3 Model
        </p>
      </div>

      {/* Chat Container */}
      <div className="flex-1 bg-card border border-border rounded-lg p-6 mb-6 overflow-y-auto space-y-4">
        {messages.map((message, idx) => (
          <div key={idx} className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-md px-4 py-2 rounded-lg ${
                message.type === "user" ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"
              }`}
            >
              {message.text}
            </div>
          </div>
        ))}
      </div>

      {/* Input Area */}
      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && handleSend()}
          placeholder="Type your answer..."
          className="flex-1 px-4 py-2 border border-input rounded-lg bg-card text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <button
          onClick={handleSend}
          className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity flex items-center gap-2"
        >
          <Send className="w-4 h-4" />
          Send
        </button>
      </div>
    </div>
  )
}
