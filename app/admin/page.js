
"use client";

import { useEffect, useState } from "react";

export default function AdminDashboard() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadLeads() {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/admin/leads", {
        cache: "no-store",
      });

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 401) {
          window.location.href = "/admin/login";
          return;
        }

        throw new Error(data.message || "Unable to load leads.");
      }

      setLeads(data.leads || []);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadLeads();
  }, []);

  return (
    <main className="min-h-screen bg-slate-950 p-6 text-white">
      <div className="mx-auto max-w-6xl">

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">
              Algo Hive Dashboard
            </h1>
            <p className="mt-2 text-slate-400">
              Lead Management System
            </p>
          </div>

          <button
            onClick={loadLeads}
            disabled={loading}
            className="rounded-lg bg-blue-600 px-5 py-3 font-semibold hover:bg-blue-500 disabled:opacity-50"
          >
            {loading ? "Loading..." : "Refresh Leads"}
          </button>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-slate-400">Total Leads</p>
            <h2 className="mt-3 text-3xl font-bold">
              {leads.length}
            </h2>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-slate-400">New Leads</p>
            <h2 className="mt-3 text-3xl font-bold">
              {leads.length}
            </h2>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-slate-400">Services Requested</p>
            <h2 className="mt-3 text-3xl font-bold">
              {new Set(leads.map((lead) => lead.service)).size}
            </h2>
          </div>
        </div>

        <div className="mt-8 rounded-xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="mb-6 text-xl font-semibold">
            Customer Inquiries
          </h2>

          {loading && (
            <p className="text-slate-400">Loading customer leads...</p>
          )}

          {error && (
            <p className="text-red-400">{error}</p>
          )}

          {!loading && !error && leads.length === 0 && (
            <p className="text-slate-400">
              No customer inquiries found.
            </p>
          )}

          <div className="space-y-4">
            {leads.map((lead) => (
              <div
                key={lead.id}
                className="rounded-lg border border-slate-800 bg-slate-950 p-5"
              >
                <div className="flex flex-wrap justify-between gap-3">
                  <h3 className="text-lg font-semibold">
                    {lead.name}
                  </h3>

                  <span className="text-sm text-slate-400">
                    {lead.created_at
                      ? new Date(lead.created_at).toLocaleString()
                      : "Date unavailable"}
                  </span>
                </div>

                <p className="mt-2 text-blue-400">
                  {lead.email}
                </p>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <p className="text-slate-300">
                    <span className="text-slate-500">Service:</span>{" "}
                    {lead.service}
                  </p>

                  <p className="text-slate-300">
                    <span className="text-slate-500">Budget:</span>{" "}
                    {lead.budget || "Not specified"}
                  </p>
                </div>

                {lead.details && (
                  <p className="mt-4 whitespace-pre-wrap text-slate-400">
                    {lead.details}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
