
"use client";

export default function AdminDashboard() {
  return (
    <main className="min-h-screen bg-slate-950 p-6 text-white">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-3xl font-bold">
          Algo Hive Admin Dashboard
        </h1>

        <p className="mt-2 text-slate-400">
          Welcome to your Lead Management System.
        </p>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-slate-400">Total Leads</p>
            <h2 className="mt-3 text-3xl font-bold">—</h2>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-slate-400">New Leads</p>
            <h2 className="mt-3 text-3xl font-bold">—</h2>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-slate-400">Services Requested</p>
            <h2 className="mt-3 text-3xl font-bold">—</h2>
          </div>
        </div>

        <div className="mt-8 rounded-xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="text-xl font-semibold">
            Lead Management
          </h2>
          <p className="mt-3 text-slate-400">
            Your customer inquiries will appear here.
          </p>
        </div>
      </div>
    </main>
  );
}
