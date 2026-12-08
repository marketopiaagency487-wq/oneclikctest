import { SHARED } from "./config";

declare global {
  interface Window { gtag?: (...a: unknown[]) => void }
}

/** يبعت الليد لـ Web3Forms لو المفتاح موجود. ما بيوقفش الواتساب/النسخ لو فشل. */
async function send(subject: string, message: string, name: string, phone: string) {
  if (!SHARED.web3formsKey) return;
  try {
    await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ access_key: SHARED.web3formsKey, subject, from_name: "one click website", name, phone, message, botcheck: "" }),
    });
  } catch { /* تجاهل */ }
}

/** يسجّل تحويل جوجل أدز: form | whatsapp | call */
function track(kind: "form" | "whatsapp" | "call") {
  const label = SHARED.conversions[kind];
  if (!SHARED.gtagId || !label || typeof window.gtag !== "function") return;
  window.gtag("event", "conversion", { send_to: `${SHARED.gtagId}/${label}` });
}

export const helpers = { send, track };
