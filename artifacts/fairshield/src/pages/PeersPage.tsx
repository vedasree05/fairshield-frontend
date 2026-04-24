import React from "react";
import { Link, useParams } from "wouter";
import { TopNav } from "@/components/TopNav";
import { Sidebar } from "@/components/Sidebar";
import { COMPANIES } from "@/data/companies";

const TIER_COLORS: Record<string, { bg: string; text: string; bar: string; border: string }> = {
  Critical:   { bg: "#fef2f2", text: "#991b1b", bar: "#dc2626", border: "#b91c1c" },
  Distressed: { bg: "#fef2f2", text: "#dc2626", bar: "#dc2626", border: "#b91c1c" },
  Watch:      { bg: "#fffbeb", text: "#d97706", bar: "#d97706", border: "#b45309" },
  Safe:       { bg: "#f0fdf4", text: "#16a34a", bar: "#16a34a", border: "#15803d" },
};

const CHART_H = 200;
const BAR_W = 56;

export default function PeersPage() {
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

  const tc = TIER_COLORS[company.tier] || TIER_COLORS["Safe"];
  const allBars = [
    { ticker: company.ticker, riskPct: company.riskPct, isSelf: true },
    ...company.peers.map((p) => ({ ...p, isSelf: false })),
  ];
  const peerAvg = Math.round(company.peers.reduce((s, p) => s + p.riskPct, 0) / company.peers.length);
  const maxPeer = Math.max(...company.peers.map((p) => p.riskPct));

  const insight =
    company.riskPct > maxPeer
      ? `${company.ticker}'s risk score is significantly above sector average, suggesting company-specific distress rather than industry-wide pressure.`
      : Math.abs(company.riskPct - peerAvg) <= 10
      ? "Risk level is in line with sector peers — monitor for industry-wide trends."
      : "Risk score is below sector average — relatively strong position within the sector.";

  const distressAnalysis = (() => {
    const allRisks = [company.riskPct, ...company.peers.map((p) => p.riskPct)];
    const sectorAvg = Math.round(allRisks.reduce((a, b) => a + b, 0) / allRisks.length);
    const diff = company.riskPct - sectorAvg;
    const peerRange = `${Math.min(...company.peers.map((p) => p.riskPct))}% to ${maxPeer}%`;

    if (company.riskPct > 65) {
      return `${company.ticker}'s risk score (${company.riskPct}%) is ${Math.abs(diff)} points above the ${company.sector} sector average (${sectorAvg}%). This suggests company-specific distress rather than broader industry pressure. The other ${company.sector} companies in the database range from ${peerRange}, well below the distress threshold.`;
    } else if (company.riskPct < sectorAvg) {
      return `${company.ticker}'s risk score (${company.riskPct}%) is ${Math.abs(diff)} points below the ${company.sector} sector average (${sectorAvg}%). The company is in a relatively strong position compared to sector peers.`;
    } else {
      return `${company.ticker}'s risk score (${company.riskPct}%) is in line with the ${company.sector} sector average (${sectorAvg}%). Monitor for broader sector-wide trends that could affect the entire group.`;
    }
  })();

  // Sector risk distribution — marker position as % of track width
  const markerPct = company.riskPct;
  const avgPct = peerAvg;

  return (
    <>
      <title>FairShield — Peers · {company.name}</title>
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
              <span className="text-[#1a1a1a]">Peer comparison</span>
            </div>

            {/* Company header */}
            <div className="flex items-start justify-between pb-5 mb-3" style={{ borderBottom: "1px solid #e8e5e0" }}>
              <div>
                <h1 className="text-[22px] font-semibold text-[#1a1a1a]">{company.name}</h1>
                <div className="text-[13px] text-[#9a9a9a] mt-1">
                  {ticker} · {company.sector} · Updated {company.updatedDate}
                </div>
              </div>
              <div className="rounded-[12px] px-5 py-3 flex flex-col items-center shrink-0" style={{ backgroundColor: tc.bg }}>
                <span className="text-[24px] font-semibold" style={{ color: tc.text }}>{company.riskPct}%</span>
                <span className="text-[12px] uppercase mt-1 tracking-wide font-medium" style={{ color: tc.text }}>{company.tier}</span>
              </div>
            </div>

            {/* Quick nav */}
            <div className="flex items-center gap-4 mb-5 text-[13px]">
              <Link href={`/risk/${ticker}`} className="text-[#2563eb] hover:underline">Risk analysis</Link>
              <span className="text-[#d0cdc7]">·</span>
              <Link href={`/mda/${ticker}`} className="text-[#2563eb] hover:underline">MD&A</Link>
              <span className="text-[#d0cdc7]">·</span>
              <span className="font-semibold text-[#1a1a1a]">Peers</span>
            </div>

            {/* Peer bar chart */}
            <div className="bg-white rounded-[12px] shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#e8e5e0] p-6 mb-5">
              <h2 className="text-[14px] font-semibold text-[#1a1a1a]">Sector peers — {company.sector}</h2>
              <p className="text-[13px] text-[#9a9a9a] mt-1 mb-6">
                How {ticker} compares to other companies in the {company.sector} sector
              </p>

              <div className="flex justify-center">
                <div className="flex items-end gap-6" style={{ height: `${CHART_H}px` }}>
                  {allBars.map((bar, i) => {
                    const bh = Math.max(Math.round((bar.riskPct / 100) * CHART_H), 3);
                    return (
                      <div key={i} className="flex flex-col items-center" style={{ width: `${BAR_W}px` }}>
                        <span className="text-[13px] font-semibold mb-1" style={{ color: bar.isSelf ? tc.text : "#9a9a9a" }}>
                          {bar.riskPct}%
                        </span>
                        <div style={{
                          width: `${BAR_W}px`,
                          height: `${bh}px`,
                          backgroundColor: bar.isSelf ? tc.bar : "#d0cdc7",
                          borderRadius: "4px 4px 0 0",
                          border: bar.isSelf ? `2px solid ${tc.border}` : "none",
                        }} />
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="flex justify-center mt-2">
                <div className="flex gap-6">
                  {allBars.map((bar, i) => (
                    <div key={i} className="text-center" style={{ width: `${BAR_W}px` }}>
                      <span className="text-[12px] font-semibold" style={{ color: bar.isSelf ? tc.text : "#9a9a9a" }}>
                        {bar.ticker}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-[#f0eeea]">
                <p className="text-[13px] text-[#6b6b6b]">{insight}</p>
              </div>
            </div>

            {/* Sector risk distribution */}
            <div className="bg-white rounded-[12px] shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#e8e5e0] p-6 mb-5">
              <h2 className="text-[14px] font-semibold text-[#1a1a1a] mb-5">Sector risk distribution</h2>

              <div className="relative px-2">
                {/* Track */}
                <div className="w-full h-[12px] rounded-full" style={{ background: "linear-gradient(to right, #16a34a, #d97706, #dc2626)" }} />

                {/* Sector avg marker */}
                <div className="absolute top-[-6px]" style={{ left: `calc(${avgPct}% - 1px)` }}>
                  <div style={{ width: "2px", height: "24px", backgroundColor: "#9a9a9a", opacity: 0.6 }} />
                </div>

                {/* Company marker triangle */}
                <div className="absolute" style={{ left: `calc(${markerPct}% - 8px)`, top: "-20px" }}>
                  <div className="flex flex-col items-center">
                    <span className="text-[10px] font-semibold whitespace-nowrap" style={{ color: tc.text }}>
                      {ticker} {company.riskPct}%
                    </span>
                    <div style={{
                      width: 0,
                      height: 0,
                      borderLeft: "6px solid transparent",
                      borderRight: "6px solid transparent",
                      borderTop: `8px solid ${tc.bar}`,
                      marginTop: "2px",
                    }} />
                  </div>
                </div>
              </div>

              <div className="flex justify-between mt-4">
                <span className="text-[11px] text-[#9a9a9a]">0% — Low risk</span>
                <span className="text-[11px] text-[#9a9a9a]">100% — High risk</span>
              </div>
              <p className="text-[12px] text-[#9a9a9a] mt-3">
                Sector average: <span className="font-medium text-[#6b6b6b]">{peerAvg}%</span>
              </p>
            </div>

            {/* Distress signal analysis */}
            <div className="bg-white rounded-[12px] shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#e8e5e0] p-6">
              <h2 className="text-[14px] font-semibold text-[#1a1a1a] mb-3">Distress signal analysis</h2>
              <p className="text-[13px] text-[#6b6b6b] leading-[1.65] bg-[#fafaf7] rounded-[8px] p-4">
                {distressAnalysis}
              </p>
            </div>

          </main>
        </div>
      </div>
    </>
  );
}
