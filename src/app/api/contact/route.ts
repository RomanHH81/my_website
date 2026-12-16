import { NextResponse } from "next/server";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";
import { forwardContact, isValidContact } from "@/lib/contactService";

export const runtime = "nodejs";
const MAX_BYTES = 16_384;

export async function POST(request: Request) {
  if (!checkRateLimit(`contact:${getClientIp(request)}`, 5, 10 * 60 * 1000)) {
    return NextResponse.json({ error: "Zu viele Anfragen. Bitte später erneut versuchen." }, { status: 429 });
  }
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    return NextResponse.json({ error: "JSON erwartet." }, { status: 415 });
  }
  // Count streamed bytes as well: Content-Length alone can be missing or false.
  const reader = request.body?.getReader();
  if (!reader) return NextResponse.json({ error: "Die Anfrage ist leer." }, { status: 400 });
  const chunks: Uint8Array[] = [];
  let length = 0;
  let body: unknown;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      length += value.byteLength;
      if (length > MAX_BYTES) {
        await reader.cancel();
        return NextResponse.json({ error: "Die Anfrage ist zu groß." }, { status: 413 });
      }
      chunks.push(value);
    }
    const data = new Uint8Array(length);
    let offset = 0;
    for (const chunk of chunks) { data.set(chunk, offset); offset += chunk.byteLength; }
    body = JSON.parse(new TextDecoder().decode(data));
  } catch {
    return NextResponse.json({ error: "Die Anfrage enthält kein gültiges JSON." }, { status: 400 });
  } finally { reader.releaseLock(); }

  if (!isValidContact(body)) {
    return NextResponse.json({ error: "Bitte prüfe Name, E-Mail, Thema und Nachricht (maximal 6000 Zeichen)." }, { status: 422 });
  }
  if (body.website?.trim()) return NextResponse.json({ message: "Anfrage entgegengenommen." });
  const result = await forwardContact(body, {
    enabled: process.env.N8N_CONTACT_ENABLED,
    url: process.env.N8N_WEBHOOK_URL,
    secret: process.env.N8N_WEBHOOK_SECRET,
  });
  return NextResponse.json(result.error ? { error: result.error } : { message: "Anfrage zur Verarbeitung übergeben." }, { status: result.status });
}

export function GET() {
  return NextResponse.json({ error: "Method not allowed" }, { status: 405, headers: { Allow: "POST" } });
}
