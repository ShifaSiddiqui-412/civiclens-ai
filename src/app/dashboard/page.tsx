
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import {
  ArrowLeft,
  RefreshCw,
  FileText,
  Clock,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

type Report = {
  id: string;
  category: string;
  description: string;
  location: string;
  status: string;
  created_at: string;
  ai_category: string | null;
  ai_priority: string | null;
  ai_summary: string | null;
  is_duplicate: boolean;
  duplicate_of: string | null;
};

export default function DashboardPage() {
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function fetchReports() {
    setLoading(true);
    setError("");

    const { data, error } = await supabase
      .from("reports")
      .select(
        "id, category, description, location, status, created_at, ai_category, ai_priority, ai_summary, is_duplicate"
      )
      .order("created_at", { ascending: false });

    if (error) {
      setError(error.message);
    } else {
      setReports((data || []) as Report[]);
    }

    setLoading(false);
  }

  useEffect(() => {
    fetchReports();
  }, []);

  const pending = reports.filter(
    (report) => report.status === "pending"
  ).length;

  const inProgress = reports.filter(
    (report) => report.status === "in_progress"
  ).length;

  const resolved = reports.filter(
    (report) => report.status === "resolved"
  ).length;

  const categoryCounts = [
    "road",
    "waste",
    "lighting",
    "water",
    "drainage",
    "other",
  ].map((category) => ({
    category,
    count: reports.filter(
      (report) => report.category === category
    ).length,
  }));

  return (
    <main className="min-h-screen bg-[#F6F4EC] text-[#292D29]">

      <nav className="border-b border-[#193D32]/15">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="font-serif text-2xl font-bold text-[#193D32]">
            civic<span className="font-normal">lens.</span>
          </Link>

          <Link href="/" className="flex items-center gap-2 text-sm text-[#193D32]">
            <ArrowLeft size={17} />
            Back to home
          </Link>
        </div>
      </nav>

      <section className="mx-auto max-w-7xl px-6 py-12">

        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C66B45]">
          CivicLens AI
        </p>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
          <h1 className="font-serif text-4xl text-[#193D32]">
            Reports Dashboard
          </h1>

          <button
            onClick={fetchReports}
            disabled={loading}
            className="flex items-center gap-2 bg-[#193D32] px-5 py-3 text-sm text-white hover:bg-[#C66B45] disabled:opacity-60"
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>

        <p className="mt-3 text-sm text-[#77796F]">
          Monitor civic issues reported by the community.
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          <div className="border border-[#193D32]/15 bg-white/70 p-6">
            <FileText className="text-[#C66B45]" size={24} />
            <p className="mt-5 text-sm text-[#77796F]">Total Reports</p>
            <p className="mt-2 text-3xl font-semibold text-[#193D32]">
              {reports.length}
            </p>
          </div>

          <div className="border border-[#193D32]/15 bg-white/70 p-6">
            <Clock className="text-[#C66B45]" size={24} />
            <p className="mt-5 text-sm text-[#77796F]">Pending</p>
            <p className="mt-2 text-3xl font-semibold text-[#193D32]">
              {pending}
            </p>
          </div>

          <div className="border border-[#193D32]/15 bg-white/70 p-6">
            <AlertCircle className="text-[#C66B45]" size={24} />
            <p className="mt-5 text-sm text-[#77796F]">In Progress</p>
            <p className="mt-2 text-3xl font-semibold text-[#193D32]">
              {inProgress}
            </p>
          </div>

          <div className="border border-[#193D32]/15 bg-white/70 p-6">
            <CheckCircle className="text-[#C66B45]" size={24} />
            <p className="mt-5 text-sm text-[#77796F]">Resolved</p>
            <p className="mt-2 text-3xl font-semibold text-[#193D32]">
              {resolved}
            </p>
          </div>

        </div>

        <div className="mt-12">
          <h2 className="font-serif text-2xl text-[#193D32]">
            Reports by Category
          </h2>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categoryCounts.map((item) => (
              <div
                key={item.category}
                className="border border-[#193D32]/15 bg-white/70 p-5"
              >
                <p className="text-sm capitalize text-[#77796F]">
                  {item.category}
                </p>

                <p className="mt-2 text-2xl font-semibold text-[#193D32]">
                  {item.count}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12">
          <h2 className="font-serif text-2xl text-[#193D32]">
            Reports by Status
          </h2>

          <div className="mt-6 space-y-6 border border-[#193D32]/15 bg-white/70 p-6">
            {[
              { label: "Pending", count: pending },
              { label: "In Progress", count: inProgress },
              { label: "Resolved", count: resolved },
            ].map((item) => (
              <div key={item.label}>
                <div className="mb-2 flex justify-between text-sm">
                  <span>{item.label}</span>
                  <span className="font-semibold">{item.count}</span>
                </div>

                <div className="h-3 w-full bg-[#E9E9DF]">
                  <div
                    className="h-3 bg-[#193D32]"
                    style={{
                      width: `${reports.length
                        ? (item.count / reports.length) * 100
                        : 0
                        }%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12">
          <h2 className="font-serif text-2xl text-[#193D32]">
            Recent Reports
          </h2>

          {loading && (
            <p className="mt-6 text-sm text-[#77796F]">
              Loading reports...
            </p>
          )}

          {error && (
            <p className="mt-6 border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              {error}
            </p>
          )}

          {!loading && !error && reports.length === 0 && (
            <p className="mt-6 text-sm text-[#77796F]">
              No reports submitted yet.
            </p>
          )}

          <div className="mt-6 grid gap-5 md:grid-cols-2">

            {reports.map((report) => (
              <article
                key={report.id}
                className="border border-[#193D32]/15 bg-white/70 p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">

                  <span className="text-xs font-semibold uppercase tracking-wider text-[#C66B45]">
                    {report.category}
                  </span>

                  <span className="bg-[#E9E9DF] px-3 py-1 text-xs text-[#193D32]">
                    {report.status.replace("_", " ")}
                  </span>

                </div>

                <p className="mt-5 text-sm leading-6 text-[#292D29]">
                  {report.description}
                </p>

                <p className="mt-4 text-sm text-[#77796F]">
                  Location: {report.location}
                </p>

                {report.ai_priority && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="bg-[#E9E9DF] px-3 py-1 text-xs font-semibold text-[#193D32]">
                      AI Priority: {report.ai_priority.toUpperCase()}
                    </span>

                    {report.is_duplicate && (
                      <span className="bg-[#FCE8E1] px-3 py-1 text-xs font-semibold text-[#A8462B]">
                        Duplicate Report
                      </span>
                    )}
                  </div>
                )}

                {report.ai_summary && (
                  <p className="mt-3 text-sm text-[#77796F]">
                    <strong>AI Summary:</strong> {report.ai_summary}
                  </p>
                )}

                <p className="mt-3 text-xs text-[#99998F]">
                  {new Date(report.created_at).toLocaleString()}
                </p>
              </article>
            ))}

          </div>
        </div>

      </section>
    </main>
  );
}
