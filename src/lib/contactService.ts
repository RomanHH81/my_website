export type ContactPayload = { name: string; email: string; interest: string; message: string; website?: string };
export function isValidContact(value: unknown): value is ContactPayload {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const v = value as Record<string, unknown>;
  return typeof v.name === "string" && v.name.trim().length >= 2 && v.name.length <= 120
    && typeof v.email === "string" && v.email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)
    && typeof v.interest === "string" && ["", "web", "automation", "design", "infra", "other"].includes(v.interest)
    && typeof v.message === "string" && v.message.trim().length >= 5 && v.message.length <= 6000
    && (v.website === undefined || (typeof v.website === "string" && v.website.length <= 200));
}

type Config = { enabled?: string; url?: string; secret?: string };
export async function forwardContact(body: ContactPayload, config: Config, send: typeof fetch = fetch): Promise<{ status: number; error?: string }> {
  if (config.enabled !== "true" || !config.url || !config.secret?.trim()) {
    return { status: 503, error: "Der Formularversand ist noch nicht eingerichtet. Bitte schreibe direkt an info@primaflow.de." };
  }
  try {
    const url = new URL(config.url);
    if (!["http:", "https:"].includes(url.protocol) || url.username || url.password) return { status: 503, error: "Der Formularversand ist momentan nicht verfügbar." };
    const response = await send(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Webhook-Secret": config.secret },
      redirect: "error",
      signal: AbortSignal.timeout(8000),
      body: JSON.stringify({
        name: body.name.trim(), email: body.email.trim(), interest: body.interest,
        message: body.message.trim(), source: "primaflow.de", submittedAt: new Date().toISOString(),
      }),
    });
    if (!response.ok) return { status: 502, error: "Die Anfrageverarbeitung ist momentan nicht erreichbar. Bitte versuche es später erneut oder schreibe per E-Mail." };
    return { status: 200 };
  } catch {
    return { status: 502, error: "Die Anfrage konnte nicht bestätigt werden. Bitte schreibe per E-Mail oder versuche es später erneut. Bei einem erneuten Versuch kann eine doppelte Anfrage entstehen." };
  }
}
