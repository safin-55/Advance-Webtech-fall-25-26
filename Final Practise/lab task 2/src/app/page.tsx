import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f3f5fb] px-4 py-8">
      <section className="w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-xl">
        <div className="bg-gradient-to-r from-slate-950 via-indigo-950 to-indigo-800 px-8 py-12 text-white sm:px-12">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 text-sm font-extrabold">
            AU
          </div>
          <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-indigo-200">
            AIUB Student Services
          </p>
          <h1 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">
            University transport, made simple.
          </h1>
          <p className="mt-4 max-w-lg text-sm leading-6 text-indigo-100">
            Apply for your monthly bus pass by submitting your student and travel details online.
          </p>
          <Link
            href="/transport"
            className="mt-8 inline-flex rounded-lg bg-white px-5 py-3 text-sm font-semibold text-indigo-900 transition hover:bg-indigo-50"
          >
            Open application form →
          </Link>
        </div>
        <div className="grid gap-4 px-8 py-6 text-sm sm:grid-cols-2 sm:px-12">
          <div>
            <p className="font-semibold text-slate-800">Monthly pass</p>
            <p className="mt-1 text-slate-500">৳1,500 per month</p>
          </div>
          <div>
            <p className="font-semibold text-slate-800">Available routes</p>
            <p className="mt-1 text-slate-500">Select from five routes</p>
          </div>
        </div>
      </section>
    </main>
  );
}