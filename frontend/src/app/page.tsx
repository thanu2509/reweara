import { backendStatus } from "../lib/health";

export const dynamic = "force-dynamic";

export default async function Home() {
  const status = await backendStatus();
  const healthy = status === "Backend reachable";

  return (
    <main className="grid min-h-screen place-items-center p-6">
      <section className="w-full max-w-md rounded-3xl bg-white p-8 shadow-sm">
        <h1 className="font-serif text-5xl tracking-tight">Reweara</h1>
        <p className="mt-2 text-stone-600">Personal wardrobe assistant</p>
        <div className="mt-8 flex items-center gap-3 border-t border-stone-200 pt-6">
          <span aria-hidden className={`size-3 shrink-0 rounded-full ${healthy ? "bg-emerald-600" : "bg-amber-500"}`} />
          <p>{status}</p>
        </div>
        <a href="/" className="mt-5 inline-block text-sm underline underline-offset-4">
          Check again
        </a>
      </section>
    </main>
  );
}
