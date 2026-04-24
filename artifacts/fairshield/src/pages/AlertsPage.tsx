import React, { useState } from "react";
import { Link, useLocation } from "wouter";
import { TopNav } from "@/components/TopNav";
import { Sidebar } from "@/components/Sidebar";

type Severity = "critical" | "warning" | "info";

const ALERTS: Array<{ color: string; ticker: string; desc: string; time: string; severity: Severity }> = [
  { color: "#dc2626", ticker: "BMTM", desc: "Going concern language detected in latest 10-K", time: "2h ago", severity: "critical" },
  { color: "#dc2626", ticker: "ACME", desc: "Risk tier changed: Watch → Distressed", time: "5h ago", severity: "critical" },
  { color: "#d97706", ticker: "OIBRQ", desc: "Sentiment shift: MD&A uncertainty language +38%", time: "1d ago", severity: "warning" },
  { color: "#d97706", ticker: "BMTM", desc: "Current ratio dropped below 1.0x threshold", time: "1d ago", severity: "warning" },
  { color: "#2563eb", ticker: "ZETA", desc: "Auditor change flagged in latest filing", time: "3d ago", severity: "info" },
  { color: "#2563eb", ticker: "ACME", desc: "Quarterly filing uploaded — analysis complete", time: "5d ago", severity: "info" },
  { color: "#d97706", ticker: "OIBRQ", desc: "Net margin turned negative for first time in 4 quarters", time: "6d ago", severity: "warning" },
  { color: "#2563eb", ticker: "RHNO", desc: "New 10-K filing available — analysis pending", time: "1w ago", severity: "info" },
  { color: "#d97706", ticker: "ACME", desc: "Debt-to-assets ratio exceeded 0.6x threshold", time: "1w ago", severity: "warning" },
  { color: "#dc2626", ticker: "BMTM", desc: "Risk score increased 12 points in 90 days", time: "2w ago", severity: "critical" },
];

const TRIGGERS = [
  "Risk tier change (any direction)",
  "Risk score moves ±10 points in 90 days",
  "Going concern language detected",
  "Sentiment shift exceeds ±30%",
  "Ratio threshold crossed (custom)",
];

type Filter = "all" | Severity;

export default function AlertsPage() {
  const [filter, setFilter] = useState<Filter>("all");
  const [, navigate] = useLocation();

  const filtered = filter === "all" ? ALERTS : ALERTS.filter((a) => a.severity === filter);

  const filterBtn = (label: string, value: Filter) => {
    const active = filter === value;
    return (
      <button
        key={value}
        onClick={() => setFilter(value)}
        className="text-[12px] font-medium px-4 py-[6px] rounded-full transition-colors"
        style={{
          backgroundColor: active ? "#2563eb" : "white",
          color: active ? "white" : "#6b6b6b",
          border: active ? "1px solid #2563eb" : "1px solid #e8e5e0",
        }}
      >
        {label}
      </button>
    );
  };

  return (
    <>
      <title>FairShield — Alerts</title>
      <div className="flex flex-col min-h-screen bg-[#f5f5f0]">
        <TopNav />
        <div className="flex flex-1 overflow-hidden">
          <Sidebar />
          <main className="flex-1 overflow-y-auto p-6 bg-[#f5f5f0]">
            {/* Header */}
            <div className="mb-6">
              <h1 className="text-[22px] font-semibold text-[#1a1a1a]">Early warning alerts</h1>
              <p className="text-[14px] text-[#9a9a9a] mt-1">
                Monitoring 24 companies. 5 new alerts in the last 7 days.
              </p>
            </div>

            {/* Filter tabs */}
            <div className="flex items-center gap-2 mb-4">
              {filterBtn("All", "all")}
              {filterBtn("Critical", "critical")}
              {filterBtn("Warning", "warning")}
              {filterBtn("Info", "info")}
            </div>

            {/* Alert list */}
            <div className="bg-white rounded-[12px] shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#e8e5e0] overflow-hidden mb-6">
              {filtered.length === 0 && (
                <div className="px-4 py-8 text-center text-[13px] text-[#9a9a9a]">No alerts for this filter.</div>
              )}
              {filtered.map((alert, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between px-4 py-[14px] border-b border-[#f0eeea] last:border-0 cursor-pointer hover:bg-[#fafaf7] transition-colors"
                  onClick={() => navigate(`/risk/${alert.ticker}`)}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: alert.color }} />
                    <span className="text-[13px] font-semibold text-[#1a1a1a] min-w-[54px]">{alert.ticker}</span>
                    <span className="text-[13px] text-[#6b6b6b]">{alert.desc}</span>
                  </div>
                  <span className="text-[12px] text-[#9a9a9a] shrink-0 ml-4">{alert.time}</span>
                </div>
              ))}
            </div>

            {/* Alert preferences */}
            <div className="bg-white rounded-[12px] shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#e8e5e0] p-6">
              <h2 className="text-[14px] font-semibold text-[#1a1a1a] mb-4">Alert triggers</h2>
              <div className="flex flex-col gap-3">
                {TRIGGERS.map((trigger) => (
                  <div key={trigger} className="flex items-center gap-3">
                    <div className="w-[8px] h-[8px] rounded-full bg-[#16a34a] shrink-0" />
                    <span className="text-[13px] text-[#6b6b6b]">{trigger}</span>
                  </div>
                ))}
              </div>
            </div>
          </main>
        </div>
      </div>
    </>
  );
}
