/** Only successful public demo responses count as an available project. */
export async function isProjectOnline(url: string | undefined, send: typeof fetch = fetch): Promise<boolean> {
  if (!url?.trim()) return false;
  try {
    const parsed = new URL(url);
    if (!["https:", "http:"].includes(parsed.protocol)) return false;
    const options: RequestInit & { next: { revalidate: number } } = {
      method: "HEAD", next: { revalidate: 60 }, redirect: "follow", signal: AbortSignal.timeout(4000),
    };
    let response = await send(parsed, options);
    // Some applications explicitly reject HEAD, even though their page works.
    if (response.status === 405 || response.status === 501) {
      response = await send(parsed, { ...options, method: "GET", signal: AbortSignal.timeout(4000) });
      await response.body?.cancel();
    }
    return response.ok;
  } catch {
    // DNS failures, TLS errors, timeouts and unavailable servers hide the demo.
    return false;
  }
}
