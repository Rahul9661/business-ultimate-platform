import { Notification } from "./models";
// Email goes out only if RESEND_API_KEY, NOTIFY_EMAIL and MAIL_FROM are set; otherwise it is recorded as "not configured".
export async function notify(type: string, message: string) {
  let emailStatus = "not configured";
  const { RESEND_API_KEY: k, NOTIFY_EMAIL: to, MAIL_FROM: from } = process.env;
  if (k && to && from) {
    try { const r = await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${k}`, "Content-Type": "application/json" }, body: JSON.stringify({ from, to, subject: `[${type}] ${message}`.slice(0, 150), text: message }) }); emailStatus = r.ok ? "sent" : "failed"; } catch { emailStatus = "failed"; }
  }
  // WhatsApp Cloud API (Meta). Free-form text only reaches numbers inside the 24h window; otherwise an approved template is needed, and status will show "failed".
  let whatsappStatus = "not configured";
  const { WHATSAPP_TOKEN: wt, WHATSAPP_PHONE_ID: wp, NOTIFY_WHATSAPP_TO: wto } = process.env;
  if (wt && wp && wto) {
    try { const r = await fetch(`https://graph.facebook.com/v20.0/${wp}/messages`, { method: "POST", headers: { Authorization: `Bearer ${wt}`, "Content-Type": "application/json" }, body: JSON.stringify({ messaging_product: "whatsapp", to: wto, type: "text", text: { body: message } }) }); whatsappStatus = r.ok ? "sent" : "failed"; } catch { whatsappStatus = "failed"; }
  }
  await Notification.create({ type, message, emailStatus, whatsappStatus });
}
