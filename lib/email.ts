import type { ContactFormData, JobRequestFormData } from "@/types"

const FROM = "Blooms by Beth <noreply@bloomsbybethchs.com>"

/** Form input goes into an HTML email body, so escape it. */
function esc(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
}

function table(rows: [string, string][]): string {
  const body = rows
    .map(([label, value]) => `<tr><td><strong>${label}</strong></td><td>${esc(value)}</td></tr>`)
    .join("\n      ")
  return `<table cellpadding="6" style="border-collapse:collapse;font-family:sans-serif;font-size:14px;">
      ${body}
    </table>`
}

async function send(opts: { replyTo: string; subject: string; html: string }): Promise<void> {
  const resendApiKey = process.env.RESEND_API_KEY
  const notificationEmail = process.env.NOTIFICATION_EMAIL

  if (!resendApiKey || !notificationEmail) return

  await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${resendApiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: FROM,
      to: [notificationEmail],
      reply_to: opts.replyTo,
      subject: opts.subject,
      html: opts.html,
    }),
  })
}

export async function sendContactNotification(data: ContactFormData): Promise<void> {
  const html = `
    <h2>New Client Inquiry — Blooms by Beth</h2>
    ${table([
      ["Name", `${data.firstName} ${data.lastName}`],
      ["Email", data.email],
      ["Phone", data.phone],
      ["Address", `${data.street}, ${data.city}, ${data.state} ${data.zip}`],
      ["Property Type", data.propertyType],
      ["Timeframe", data.projectTimeframe],
      ["Budget", data.budgetRange],
      ["Preferred Contact", data.contactMethod],
      ["Message", data.message],
    ])}
  `

  await send({
    replyTo: data.email,
    subject: `New Client Inquiry from ${data.firstName} ${data.lastName}`,
    html,
  })
}

export async function sendJobRequestNotification(data: JobRequestFormData): Promise<void> {
  const html = `
    <h2>Existing Client Job Request — Blooms by Beth</h2>
    ${table([
      ["Name", `${data.firstName} ${data.lastName}`],
      ["Email", data.email],
      ["Phone", data.phone],
      ["Preferred Contact", data.contactMethod],
      ["Service Address", `${data.street}, ${data.city} ${data.zip}`],
      ["Request", data.requestType],
      ["Timing", data.timeframe],
      ["Details", data.message],
    ])}
  `

  await send({
    replyTo: data.email,
    subject: `Existing Client Request from ${data.firstName} ${data.lastName}: ${data.requestType}`,
    html,
  })
}
