"use client"

import * as React from "react"
import { X, Send, CheckCircle2, AlertCircle, Loader2, MessageSquare, ExternalLink } from "lucide-react"

export interface MessageMeModalProps {
  isOpen: boolean
  onClose: () => void
}

const WHATSAPP_NUMBER = "918669571755"

export default function MessageMeModal({ isOpen, onClose }: MessageMeModalProps) {
  const [name, setName] = React.useState("")
  const [message, setMessage] = React.useState("")
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [status, setStatus] = React.useState<"idle" | "success" | "error">("idle")
  const [errorMessage, setErrorMessage] = React.useState("")
  const [isApiConfigured, setIsApiConfigured] = React.useState(true)

  const nameInputRef = React.useRef<HTMLInputElement | null>(null)

  // Focus the name field when opened
  React.useEffect(() => {
    if (isOpen) {
      setStatus("idle")
      setErrorMessage("")
      setTimeout(() => {
        nameInputRef.current?.focus()
      }, 200)
    }
  }, [isOpen])

  // Handle ESC key to close
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose()
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isOpen, onClose])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const trimmedName = name.trim()
    const trimmedMessage = message.trim()

    if (!trimmedName) {
      setStatus("error")
      setErrorMessage("Please enter your name.")
      nameInputRef.current?.focus()
      return
    }

    if (!trimmedMessage) {
      setStatus("error")
      setErrorMessage("Please write a message before sending.")
      return
    }

    setIsSubmitting(true)
    setStatus("idle")
    setErrorMessage("")

    try {
      const response = await fetch("/api/message", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: trimmedName,
          message: trimmedMessage,
        }),
      })

      const data = await response.json()

      if (response.ok && data.success) {
        setStatus("success")
        setMessage("")
      } else {
        setStatus("error")
        setIsApiConfigured(data.configured !== false)
        setErrorMessage(
          data.error || "Could not confirm WhatsApp delivery. Please try again or reach out directly."
        )
      }
    } catch (err: unknown) {
      console.error("[MessageMe Submit Error]", err)
      setStatus("error")
      setErrorMessage("Network error occurred while connecting to server. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  // Direct WhatsApp fallback if API credentials are not yet configured on the server
  const handleDirectWhatsAppFallback = () => {
    const formatted =
      `New Portfolio Inquiry\n\n` +
      `Visitor Name: ${name.trim() || "Visitor"}\n` +
      `Message:\n${message.trim()}\n\n` +
      `Source: Portfolio Website`
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(formatted)}`
    window.open(url, "_blank", "noopener,noreferrer")
  }

  const handleReset = () => {
    setStatus("idle")
    setErrorMessage("")
  }

  if (!isOpen) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="message-me-title"
      className="fixed inset-0 z-50 flex items-end justify-end p-3 sm:p-6 pointer-events-none"
    >
      {/* Mobile backdrop for easy dismissal */}
      <div
        className="fixed inset-0 bg-black/30 backdrop-blur-[2px] transition-opacity duration-200 pointer-events-auto sm:hidden"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Messaging Card */}
      <div
        className="relative w-full max-w-[380px] rounded-3xl border border-[#111]/12 bg-white/98 shadow-[0_24px_64px_-12px_rgba(0,0,0,0.32)] backdrop-blur-xl transition-all duration-300 ease-out pointer-events-auto flex flex-col overflow-hidden animate-in fade-in zoom-in-95 slide-in-from-bottom-5"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#111]/8 bg-[#fbfbf9] px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-2xl border border-[#5fb57a]/40 bg-[#5fb57a]/15 text-[#24733e]">
              <MessageSquare size={17} />
            </div>
            <div>
              <h2
                id="message-me-title"
                className="font-[Archivo_Black,Arial_Black,sans-serif] text-base font-black uppercase tracking-tight text-[#111]"
              >
                Message Me
              </h2>
              <p className="text-[11px] font-medium text-[#111]/60">
                Direct WhatsApp Delivery &bull; +91 86695 71755
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#111]/10 bg-white text-[#111]/60 transition-colors hover:bg-[#111] hover:text-white"
            aria-label="Close message window"
          >
            <X size={15} />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5">
          {status === "success" ? (
            /* Success Confirmation State */
            <div className="flex flex-col items-center text-center py-4 space-y-3.5 animate-in fade-in duration-300">
              <div className="flex h-13 w-13 items-center justify-center rounded-full bg-[#5fb57a]/20 text-[#24733e] border border-[#5fb57a]/40">
                <CheckCircle2 size={30} className="text-[#24733e]" />
              </div>

              <div className="space-y-1.5">
                <h3 className="font-[Archivo_Black,Arial_Black,sans-serif] text-sm font-black text-[#111]">
                  Delivered Directly to WhatsApp!
                </h3>
                <p className="text-xs leading-relaxed text-[#111]/80 max-w-xs font-medium">
                  Your message has been sent successfully! Thank you for reaching out.
                </p>
              </div>

              <div className="rounded-xl border border-[#5fb57a]/30 bg-[#5fb57a]/10 p-2.5 text-[11px] font-medium text-[#24733e] w-full">
                Priyash will receive your message and respond shortly.
              </div>

              <div className="flex items-center gap-2 pt-2 w-full">
                <button
                  type="button"
                  onClick={handleReset}
                  className="flex-1 rounded-full border border-[#111]/15 bg-[#fbfbf9] py-2 text-xs font-bold text-[#111] hover:bg-[#111]/5"
                >
                  Send Another
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 rounded-full bg-[#111] py-2 text-xs font-bold text-white hover:bg-[#5fb57a] hover:text-[#111] transition-colors"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            /* Input Form State */
            <form onSubmit={handleSubmit} className="space-y-3.5">
              {/* Name Field */}
              <div>
                <label
                  htmlFor="visitor-name"
                  className="block text-[11px] font-extrabold uppercase tracking-wider text-[#111]/70 mb-1"
                >
                  Your Name
                </label>
                <input
                  ref={nameInputRef}
                  id="visitor-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Alex Smith"
                  disabled={isSubmitting}
                  maxLength={100}
                  className="w-full rounded-xl border border-[#111]/15 bg-white px-3.5 py-2 text-xs font-medium text-[#111] placeholder:text-[#111]/40 focus:border-[#5fb57a] focus:outline-none focus:ring-2 focus:ring-[#5fb57a]/20 disabled:opacity-60"
                />
              </div>

              {/* Message Field */}
              <div>
                <label
                  htmlFor="visitor-message"
                  className="block text-[11px] font-extrabold uppercase tracking-wider text-[#111]/70 mb-1"
                >
                  Message
                </label>
                <textarea
                  id="visitor-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message here..."
                  disabled={isSubmitting}
                  maxLength={2000}
                  className="w-full resize-none rounded-xl border border-[#111]/15 bg-white px-3.5 py-2.5 text-xs font-medium text-[#111] placeholder:text-[#111]/40 focus:border-[#5fb57a] focus:outline-none focus:ring-2 focus:ring-[#5fb57a]/20 disabled:opacity-60"
                />
              </div>

              {/* Error Message Alert */}
              {status === "error" && (
                <div className="rounded-xl border border-red-500/30 bg-red-50 p-3 text-xs text-red-800 space-y-2 animate-in fade-in duration-200">
                  <div className="flex items-start gap-2">
                    <AlertCircle size={15} className="text-red-600 flex-none mt-0.5" />
                    <span className="leading-snug font-medium">{errorMessage}</span>
                  </div>

                  {!isApiConfigured && (
                    <div className="pt-1 border-t border-red-200">
                      <p className="text-[11px] text-red-700 mb-2">
                        WhatsApp Cloud API keys are missing in <code>.env.local</code>. You can still send directly via WhatsApp:
                      </p>
                      <button
                        type="button"
                        onClick={handleDirectWhatsAppFallback}
                        className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#25D366] px-3 py-1.5 text-xs font-extrabold text-white hover:bg-[#20ba59]"
                      >
                        <span>Open Directly in WhatsApp</span>
                        <ExternalLink size={12} />
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Action Button */}
              <button
                type="submit"
                disabled={isSubmitting || !name.trim() || !message.trim()}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#111] bg-[#111] py-3 text-xs font-extrabold text-white transition-all hover:border-[#5fb57a] hover:bg-[#5fb57a] hover:text-[#111] disabled:opacity-35 disabled:hover:bg-[#111] disabled:hover:text-white shadow-sm"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={15} className="animate-spin text-[#5fb57a]" />
                    <span>Delivering to WhatsApp...</span>
                  </>
                ) : (
                  <>
                    <Send size={14} />
                    <span>Send Message</span>
                  </>
                )}
              </button>

              <p className="text-center font-mono text-[10px] text-[#111]/45">
                Sends securely to Priyash&apos;s WhatsApp (+91 86695 71755)
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
