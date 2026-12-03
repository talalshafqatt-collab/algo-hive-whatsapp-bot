
"use client";

import { useEffect, useState } from "react";

const STATUSES = [
  "New",
  "Contacted",
  "In Progress",
  "Converted",
  "Rejected",
];

export default function AdminDashboard() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updating, setUpdating] = useState("");

  async function loadLeads() {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/admin/leads", {
        cache: "no-store",
      });

      const data = await response.json();

      if (response.status === 401) {
        window.location.href = "/admin/login";
        return;
      }

      if (!response.ok) {
        throw new Error(data.message || "Unable to load leads.");
      }

      setLeads(data.leads || []);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  async function updateStatus(id, status) {
    setUpdating(id);
    setError("");

    try {
      const response = await fetch("/api/admin/leads/status", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id, status }),
      });

      const data = await response.json();

      if (response.status === 401) {
        window.location.href = "/admin/login";
        return;
      }

      if (!response.ok) {
        throw new Error(data.message || "Status update failed.");
      }

      setLeads((current) =>
        current.map((lead) =>
          lead.id === id ? { ...lead, status: data.lead.status } : lead
        )
      );
    } catch (err) {
      setError(err.message || "Could not update status.");
    } finally {
      setUpdating("");
    }
  }

  useEffect(() => {
    loadLeads();
  }, []);

  const countStatus = (status) =>
    leads.filter((lead) => (lead.status || "New") === status).length;

  return (
    <main className="min-h-screen bg-slate-950 p-6 text-white">
      <div className="mx-auto max-w-6xl">

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">
              Algo Hive CRM
            </h1>
            <p className="mt-2 text-slate-400">
              Lead Management Dashboard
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

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {STATUSES.map((status) => (
            <div
              key={status}
              className="rounded-xl border border-slate-800 bg-slate-900 p-5"
            >
              <p className="text-sm text-slate-400">{status}</p>
              <h2 className="mt-2 text-3xl font-bold">
                {loading ? "—" : countStatus(status)}
              </h2>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="mb-6 text-xl font-semibold">
            Customer Inquiries ({leads.length})
          </h2>

          {loading && (
            <p className="text-slate-400">Loading leads...</p>
          )}

          {error && (
            <p className="mb-4 text-red-400">{error}</p>
          )}

          {!loading && !error && leads.length === 0 && (
            <p className="text-slate-400">No inquiries found.</p>
          )}

          <div className="space-y-4">
            {leads.map((lead) => (
              <div
                key={lead.id}
                className="rounded-lg border border-slate-800 bg-slate-950 p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-lg font-semibold">
                    {lead.name}
                  </h3>

                  <span className="text-sm text-slate-400">
                    {lead.created_at
                      ? new Date(lead.created_at).toLocaleString()
                      : "Date unavailable"}
                  </span>
                </div>

                <p className="mt-2 text-blue-400">{lead.email}</p>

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

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <label
                    htmlFor={`status-${lead.id}`}
                    className="text-sm text-slate-400"
                  >
                    Lead Status:
                  </label>

                  <select
                    id={`status-${lead.id}`}
                    value={lead.status || "New"}
                    disabled={updating === lead.id}
                    onChange={(event) =>
                      updateStatus(lead.id, event.target.value)
                    }
                    className="rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-white outline-none focus:border-blue-500 disabled:opacity-50"
                  >
                    {STATUSES.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>

                  {updating === lead.id && (
                    <span className="text-sm text-blue-400">
                      Saving...
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </main>
  );
}
