import { NextRequest, NextResponse } from "next/server"

// Meta WhatsApp Cloud API endpoint configuration
const META_GRAPH_API_VERSION = "v21.0"
const DEFAULT_RECIPIENT = "918669571755"

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { name, message } = body

    // 1. Validate inputs
    if (!name || typeof name !== "string" || !name.trim()) {
      return NextResponse.json(
        { success: false, error: "Please enter your name." },
        { status: 400 }
      )
    }

    if (!message || typeof message !== "string" || !message.trim()) {
      return NextResponse.json(
        { success: false, error: "Please write a message before sending." },
        { status: 400 }
      )
    }

    const trimmedName = name.trim().slice(0, 100)
    const trimmedMessage = message.trim().slice(0, 2000)

    // 2. Read environment variables
    const apiToken = process.env.WHATSAPP_API_TOKEN
    const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID
    const recipientNumber =
      process.env.WHATSAPP_RECIPIENT_NUMBER?.replace(/[^0-9]/g, "") || DEFAULT_RECIPIENT
    const templateName = process.env.WHATSAPP_TEMPLATE_NAME

    // 3. Check if WhatsApp Cloud API credentials are configured
    if (!apiToken || !phoneNumberId) {
      console.warn(
        "[WhatsApp API] Missing WHATSAPP_API_TOKEN or WHATSAPP_PHONE_NUMBER_ID in environment."
      )
      return NextResponse.json(
        {
          success: false,
          configured: false,
          error:
            "WhatsApp Cloud API credentials are not yet configured on the server. Please set WHATSAPP_API_TOKEN and WHATSAPP_PHONE_NUMBER_ID in your .env.local file.",
          recipient: recipientNumber,
        },
        { status: 503 }
      )
    }

    // 4. Construct formatted notification content
    const now = new Date()
    const submissionTime = now.toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      dateStyle: "medium",
      timeStyle: "short",
    })

    const formattedBody =
      `📩 *New Portfolio Inquiry*\n\n` +
      `👤 *Visitor Name:* ${trimmedName}\n` +
      `💬 *Message:*\n${trimmedMessage}\n\n` +
      `🌐 *Source:* Portfolio Website (Priyash Pagare)\n` +
      `⏰ *Submission Time:* ${submissionTime} IST`

    // 5. Send to Meta WhatsApp Business Cloud API
    const metaEndpoint = `https://graph.facebook.com/${META_GRAPH_API_VERSION}/${phoneNumberId}/messages`

    // Payload: either template or freeform text
    let payload: Record<string, unknown>

    if (templateName) {
      payload = {
        messaging_product: "whatsapp",
        recipient_type: "individual",
        to: recipientNumber,
        type: "template",
        template: {
          name: templateName,
          language: { code: "en_US" },
          components: [
            {
              type: "body",
              parameters: [
                { type: "text", text: trimmedName },
                { type: "text", text: trimmedMessage },
                { type: "text", text: submissionTime },
              ],
            },
          ],
        },
      }
    } else {
      payload = {
        messaging_product: "whatsapp",
        recipient_type: "individual",
        to: recipientNumber,
        type: "text",
        text: {
          preview_url: false,
          body: formattedBody,
        },
      }
    }

    const response = await fetch(metaEndpoint, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    })

    const data = await response.json()

    if (!response.ok) {
      const errorMessage =
        data?.error?.message ||
        data?.error?.error_user_msg ||
        `Meta Graph API returned status ${response.status}`
      console.error("[WhatsApp Cloud API Error]", data)

      return NextResponse.json(
        {
          success: false,
          configured: true,
          error: `WhatsApp delivery failed: ${errorMessage}`,
          code: data?.error?.code,
        },
        { status: response.status }
      )
    }

    const messageId = data?.messages?.[0]?.id || "sent"
    return NextResponse.json({
      success: true,
      messageId,
      recipient: recipientNumber,
      timestamp: submissionTime,
    })
  } catch (error: unknown) {
    const errorMsg = error instanceof Error ? error.message : "Internal server error"
    console.error("[WhatsApp Route Handler Error]", error)
    return NextResponse.json(
      { success: false, error: `Server error: ${errorMsg}` },
      { status: 500 }
    )
  }
}
