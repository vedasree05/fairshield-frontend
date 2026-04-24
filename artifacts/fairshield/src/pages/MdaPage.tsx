import React from "react";
import { Link, useParams } from "wouter";
import { TopNav } from "@/components/TopNav";
import { Sidebar } from "@/components/Sidebar";
import { COMPANIES } from "@/data/companies";

const TIER_COLORS: Record<string, { bg: string; text: string }> = {
  Critical:   { bg: "#fef2f2", text: "#991b1b" },
  Distressed: { bg: "#fef2f2", text: "#dc2626" },
  Watch:      { bg: "#fffbeb", text: "#d97706" },
  Safe:       { bg: "#f0fdf4", text: "#16a34a" },
};

const EXCERPTS = [
  {
    text: "The Company has incurred significant losses and has a working capital deficiency that raise substantial doubt about its ability to continue as a going concern.",
    source: "10-K, Item 7 — MD&A, Page 34",
  },
  {
    text: "There can be no assurance that the Company will be able to obtain additional financing on terms acceptable to the Company, or at all.",
    source: "10-K, Item 7 — MD&A, Page 35",
  },
];

export default function MdaPage() {
  const params = useParams<{ ticker: string }>();
  const ticker = params.ticker?.toUpperCase() || "BMTM";
  const company = COMPANIES[ticker];

  if (!company) {
    return (
      <div className="flex flex-col min-h-screen bg-[#f5f5f0]">
        <TopNav />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="text-[22px] font-semibold text-[#1a1a1a] mb-2">Company not found</div>
            <Link href="/" className="text-[13px] text-[#2563eb] hover:underline">← Dashboard</Link>
          </div>
        </main>
      </div>
    );
  }

  const tierStyle = TIER_COLORS[company.tier] || TIER_COLORS["Safe"];

  const tonePoints = [
    { year: "2023", value: "0.12",  dot: "#9a9a9a", valColor: "#9a9a9a" },
    { year: "2024", value: "-0.31", dot: "#d97706", valColor: "#d97706" },
    { year: "2025", value: company.sentimentScore, dot: "#dc2626", valColor: "#dc2626" },
  ];

  return (
    <>
      <title>FairShield — MD&A · {company.name}</title>
      <div className="flex flex-col min-h-screen bg-[#f5f5f0]">
        <TopNav />
        <div className="flex flex-1 overflow-hidden">
          <Sidebar activeTicker={ticker} />
          <main className="flex-1 overflow-y-auto p-6 bg-[#f5f5f0]">

            {/* Breadcrumb */}
            <div className="text-[12px] text-[#9a9a9a] mb-3">
              <Link href="/" className="text-[#2563eb] hover:underline">Dashboard</Link>
              <span className="mx-1">/</span>
              <span>{ticker}</span>
              <span className="mx-1">/</span>
              <span className="text-[#1a1a1a]">MD&A analysis</span>
            </div>

            {/* Company header */}
            <div className="flex items-start justify-between pb-5 mb-3" style={{ borderBottom: "1px solid #e8e5e0" }}>
              <div>
                <h1 className="text-[22px] font-semibold text-[#1a1a1a]">{company.name}</h1>
                <div className="text-[13px] text-[#9a9a9a] mt-1">
                  {ticker} · {company.sector} · Updated {company.updatedDate}
                </div>
              </div>
              <div className="rounded-[12px] px-5 py-3 flex flex-col items-center shrink-0" style={{ backgroundColor: tierStyle.bg }}>
                <span className="text-[24px] font-semibold" style={{ color: tierStyle.text }}>{company.riskPct}%</span>
                <span className="text-[12px] uppercase mt-1 tracking-wide font-medium" style={{ color: tierStyle.text }}>{company.tier}</span>
              </div>
            </div>

            {/* Quick nav */}
            <div className="flex items-center gap-4 mb-5 text-[13px]">
              <Link href={`/risk/${ticker}`} className="text-[#2563eb] hover:underline">Risk analysis</Link>
              <span className="text-[#d0cdc7]">·</span>
              <span className="font-semibold text-[#1a1a1a]">MD&A</span>
              <span className="text-[#d0cdc7]">·</span>
              <Link href={`/peers/${ticker}`} className="text-[#2563eb] hover:underline">Peers</Link>
            </div>

            {/* Filing info */}
            <div className="text-[13px] text-[#9a9a9a] mb-5">
              10-K filed <span className="font-medium text-[#1a1a1a]">{company.mdaFilingDate}</span>
            </div>

            {/* Red flag detection */}
            <div className="bg-white rounded-[12px] shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#e8e5e0] mb-5">
              <div className="p-6 border-b border-[#f0eeea]">
                <h2 className="text-[14px] font-semibold text-[#1a1a1a]">Red flag detection</h2>
              </div>
              <div className="flex flex-col">
                {[
                  { badge: "Going concern", bg: "#fef2f2", tc: "#dc2626", desc: `The filing contains: "...raise substantial doubt about our ability to continue as a going concern..."`, highlights: ["substantial doubt", "going concern"] },
                  { badge: "Uncertainty",   bg: "#fef2f2", tc: "#dc2626", desc: "Uncertainty language frequency: +62% vs prior year filing. Hedging phrases up 3.1x.", highlights: [] },
                  { badge: "Boilerplate",   bg: "#fffbeb", tc: "#d97706", desc: "Boilerplate similarity score: 34% (down from 78% in prior year — significant new risk language added).", highlights: [] },
                  { badge: "Tone shift",    bg: "#fffbeb", tc: "#d97706", desc: `Sentiment trajectory: 0.12 → -0.31 → ${company.sentimentScore} over last 3 annual filings.`, highlights: [] },
                  { badge: "Auditor",       bg: "#eff6ff", tc: "#2563eb", desc: "Auditor changed from Deloitte to regional firm (flagged — correlated with elevated risk).", highlights: [] },
                ].map((row, i, arr) => (
                  <div key={i} className={`flex items-start gap-4 p-4 ${i < arr.length - 1 ? "border-b border-[#f0eeea]" : ""}`}>
                    <span className="text-[11px] font-medium px-2 py-[2px] rounded-[4px] shrink-0 w-[100px] text-center mt-[2px]" style={{ backgroundColor: row.bg, color: row.tc }}>
                      {row.badge}
                    </span>
                    <p className="text-[13px] text-[#6b6b6b] leading-[1.5]">{row.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Tone timeline */}
            <div className="bg-white rounded-[12px] shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#e8e5e0] p-6 mb-5">
              <h2 className="text-[14px] font-semibold text-[#1a1a1a] mb-6">Tone timeline</h2>
              <div className="relative flex items-start max-w-[400px]">
                <div className="absolute" style={{ top: "28px", left: "calc(16.66% + 5px)", right: "calc(16.66% + 5px)", height: "2px", backgroundColor: "#e8e5e0", zIndex: 0 }} />
                {tonePoints.map((pt, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center relative z-10">
                    <span className="text-[13px] font-medium mb-2" style={{ color: pt.valColor }}>{pt.value}</span>
                    <div className="rounded-full ring-4 ring-white" style={{ width: "12px", height: "12px", backgroundColor: pt.dot }} />
                    <span className="text-[11px] text-[#9a9a9a] mt-2">{pt.year}</span>
                  </div>
                ))}
              </div>
              <p className="text-[12px] text-[#9a9a9a] mt-6">
                Sentiment score declining year-over-year — negative language accelerating in most recent filing.
              </p>
            </div>

            {/* Key excerpts */}
            <div className="bg-white rounded-[12px] shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#e8e5e0] p-6">
              <h2 className="text-[14px] font-semibold text-[#1a1a1a] mb-5">Highlighted filing language</h2>
              <div className="flex flex-col gap-5">
                {EXCERPTS.map((ex, i) => (
                  <div key={i}>
                    <blockquote
                      className="text-[14px] italic text-[#6b6b6b] leading-[1.65] p-4"
                      style={{ borderLeft: "3px solid #dc2626", backgroundColor: "#fafaf7" }}
                    >
                      "{ex.text}"
                    </blockquote>
                    <p className="text-[11px] text-[#9a9a9a] mt-2 ml-1">Source: {ex.source}</p>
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
