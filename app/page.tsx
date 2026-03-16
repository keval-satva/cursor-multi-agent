import { Button } from "@/components/ui/Button";

export default function HomePage(): JSX.Element {
  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-950 text-slate-50">
      <div className="max-w-xl px-6 py-8 rounded-2xl border border-slate-800 shadow-2xl bg-slate-900/80">
        <h1 className="text-3xl font-semibold mb-3">Frontend is ready</h1>
        <p className="text-slate-300 mb-6">
          This Next.js app is configured to talk to the Express + Prisma backend.
          You can now start building pages using the shared UI components and API helpers.
        </p>
        <Button>Get Started</Button>
      </div>
    </main>
  );
}
