export async function backendStatus() {
  const base = process.env.BACKEND_URL ?? "http://127.0.0.1:8000";
  try {
    const response = await fetch(new URL("/health", base), {
      cache: "no-store",
      signal: AbortSignal.timeout(3000),
    });
    const data = await response.json().catch(() => null);
    return response.status === 200 && data?.status === "ok"
      ? "Backend reachable"
      : "Backend returned an unexpected response";
  } catch {
    return "Backend unreachable";
  }
}
