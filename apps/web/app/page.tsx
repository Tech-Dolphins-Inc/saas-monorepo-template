import { getAppConfig } from "@template/config";
import { Button } from "@template/ui";

import { landing } from "./landing";

export default function HomePage() {
  const config = getAppConfig();

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-white">
      <section className="mx-auto max-w-3xl space-y-8">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
          {landing.eyebrow}
        </p>
        <div className="space-y-4">
          <h1 className="text-5xl font-bold tracking-tight">
            {landing.headline}
          </h1>
          <p className="text-lg text-slate-300">{landing.body}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-sm text-slate-300">
          App URL: <code>{config.appUrl}</code>
        </div>
        <Button>Replace this landing page</Button>
      </section>
    </main>
  );
}
