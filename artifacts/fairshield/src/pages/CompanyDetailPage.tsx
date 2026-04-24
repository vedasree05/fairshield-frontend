import React, { useState } from "react";
import { Link, useParams, useLocation } from "wouter";
import { jsPDF } from "jspdf";
import { TopNav } from "@/components/TopNav";
import { MetricCard } from "@/components/MetricCard";
import { RiskBadge } from "@/components/RiskBadge";
import { COMPANIES, QUARTERS, WATCHLIST_TICKERS, type Company } from "@/data/companies";

const CHART_HEIGHT = 120;
const DISTRESS_THRESHOLD = 65;
const PEER_CHART_HEIGHT = 160;

function PeerComparisonCard({ company }: { company: Company }) {
  const allBars = [
    { ticker: company.ticker, name: company.name, riskPct: company.riskPct, isFeatured: true },
    ...company.peers.map((p) => ({ ...p, isFeatured: false })),
  ];

  const peerAvg =
    company.peers.reduce((sum, p) => sum + p.riskPct, 0) / company.peers.length;

  const insight = (() => {
    const allPeerRisks = company.peers.map((p) => p.riskPct);
    const maxPeer = Math.max(...allPeerRisks);
    if (company.riskPct > maxPeer) {
      return `${company.ticker}'s risk score is significantly above sector average, suggesting company-specific distress rather than industry-wide pressure.`;
    } else if (Math.abs(company.riskPct - peerAvg) <= 10) {
      return "Risk level is in line with sector peers — monitor for industry-wide trends.";
    } else {
      return "Risk score is below sector average — relatively strong position within the sector.";
    }
  })();

  const featuredColors: Record<string, { bar: string; border: string; label: string }> = {
    Critical: { bar: "#dc2626", border: "#b91c1c", label: "#dc2626" },
    Distressed: { bar: "#dc2626", border: "#b91c1c", label: "#dc2626" },
    Watch: { bar: "#d97706", border: "#b45309", label: "#d97706" },
    Safe: { bar: "#16a34a", border: "#15803d", label: "#16a34a" },
  };
  const fc = featuredColors[company.tier] || featuredColors["Safe"];

  return (
    <div className="bg-white rounded-[12px] shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#e8e5e0] p-6 mb-6">
      <h2 className="text-[14px] font-semibold text-[#1a1a1a]">
        Sector peers — {company.sector}
      </h2>
      <p className="text-[13px] text-[#9a9a9a] mt-1 mb-5">
        How {company.ticker} compares to other companies in the {company.sector} sector
      </p>

      {/* Bar chart */}
      <div className="flex justify-center">
        <div className="flex items-end gap-6" style={{ height: `${PEER_CHART_HEIGHT}px` }}>
          {allBars.map((bar, i) => {
            const barHeight = Math.max(Math.round((bar.riskPct / 100) * PEER_CHART_HEIGHT), 3);
            return (
              <div key={i} className="flex flex-col items-center" style={{ width: "48px" }}>
                <span
                  className="text-[12px] font-semibold mb-1 block"
                  style={{ color: bar.isFeatured ? fc.label : "#9a9a9a" }}
                >
                  {bar.riskPct}%
                </span>
                <div
                  style={{
                    width: "48px",
                    height: `${barHeight}px`,
                    backgroundColor: bar.isFeatured ? fc.bar : "#d0cdc7",
                    borderRadius: "4px 4px 0 0",
                    border: bar.isFeatured ? `2px solid ${fc.border}` : "none",
                    flexShrink: 0,
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Ticker labels */}
      <div className="flex justify-center mt-2">
        <div className="flex gap-6">
          {allBars.map((bar, i) => (
            <div key={i} className="text-center" style={{ width: "48px" }}>
              <span
                className="text-[12px] font-semibold block"
                style={{ color: bar.isFeatured ? fc.label : "#9a9a9a" }}
              >
                {bar.ticker}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Insight */}
      <div className="mt-5 pt-4 border-t border-[#f0eeea]">
        <p className="text-[13px] text-[#6b6b6b]">{insight}</p>
      </div>
    </div>
  );
}

export default function CompanyDetailPage() {
  const params = useParams<{ ticker: string }>();
  const [, navigate] = useLocation();
  const ticker = params.ticker?.toUpperCase() || "BMTM";
  const company = COMPANIES[ticker];
  const [exporting, setExporting] = useState(false);

  function handleExportPDF() {
    if (exporting) return;
    setExporting(true);

    try {
      const doc = new jsPDF({ unit: "mm", format: "letter", orientation: "portrait" });
      const marginL = 25;
      const marginR = 25;
      const marginTop = 20;
      const marginBottom = 20;
      const pageW = 215.9;
      const pageH = 279.4;
      const contentW = pageW - marginL - marginR;
      let y = marginTop;

      const tierColor: Record<string, [number, number, number]> = {
        Critical:   [204,   0,   0],
        Distressed: [204,   0,   0],
        Watch:      [180, 100,   0],
        Safe:       [ 34, 139,  34],
      };
      const riskRgb = tierColor[company.tier] || [0, 0, 0];

      function checkPage(needed = 10) {
        if (y + needed > pageH - marginBottom) {
          doc.addPage();
          y = marginTop;
        }
      }

      function line(text: string, size: number, style: "bold" | "normal", rgb: [number,number,number] = [0,0,0], indent = 0) {
        checkPage(size * 0.35 + 3);
        doc.setFont("helvetica", style);
        doc.setFontSize(size);
        doc.setTextColor(...rgb);
        doc.text(text, marginL + indent, y);
        y += size * 0.35 + 2;
      }

      function para(text: string, size: number, rgb: [number,number,number] = [0,0,0]) {
        doc.setFont("helvetica", "normal");
        doc.setFontSize(size);
        doc.setTextColor(...rgb);
        const lines = doc.splitTextToSize(text, contentW);
        for (const l of lines) {
          checkPage(size * 0.35 + 2);
          doc.text(l, marginL, y);
          y += size * 0.35 + 1.5;
        }
        y += 1;
      }

      function rule() {
        checkPage(4);
        doc.setDrawColor(180, 180, 180);
        doc.setLineWidth(0.3);
        doc.line(marginL, y, pageW - marginR, y);
        y += 4;
      }

      function sectionHeader(n: string) {
        y += 3;
        checkPage(8);
        line(n, 12, "bold", [0, 0, 0]);
        y += 1;
      }

      // ── HEADER ──────────────────────────────────────────────────────────
      line("FairShield — Risk Assessment Report", 18, "bold", [0, 0, 0]);
      rule();
      line(`${company.name} (${company.ticker})`, 14, "bold", [0, 0, 0]);
      y += 1;
      line(`Sector: ${company.sector}  |  Report date: April 24, 2026  |  Data updated: ${company.updatedDate}`, 10, "normal", [100, 100, 100]);
      y += 1;

      doc.setFont("helvetica", "bold");
      doc.setFontSize(12);
      doc.setTextColor(...riskRgb);
      doc.text(`Risk score: ${company.riskPct}% — ${company.tier.toUpperCase()}`, marginL, y);
      y += 7;
      rule();

      // ── SECTION 1 — Financial snapshot ──────────────────────────────────
      sectionHeader("1.  Financial snapshot");

      const metrics: Array<[string, string, boolean]> = [
        ["Liquidity:", company.liquidity, company.liquidityNegative],
        ["Leverage:", company.leverage, company.leverageNegative],
        ["Net margin:", company.netMargin, company.netMarginNegative],
        ["Cash flow:", company.cashFlow, company.cashFlowNegative],
      ];
      for (const [label, val, neg] of metrics) {
        checkPage(7);
        doc.setFont("helvetica", "normal");
        doc.setFontSize(11);
        doc.setTextColor(0, 0, 0);
        doc.text(label, marginL, y);
        doc.setTextColor(...(neg ? [204, 0, 0] : [0, 0, 0]) as [number,number,number]);
        doc.text(val, marginL + 50, y);
        y += 6;
      }

      // ── SECTION 2 — Executive summary ───────────────────────────────────
      sectionHeader("2.  Executive summary");
      para(`${company.summaryLead}${company.summaryBody}`, 11);
      y += 1;
      para(`Signal status: ${company.signalText}`, 10, [100, 100, 100]);

      // ── SECTION 3 — Risk drivers ─────────────────────────────────────────
      sectionHeader("3.  Key risk drivers");
      company.shapDrivers.forEach((d, i) => {
        const direction = d.positive ? "reduces risk" : "increases risk";
        const rgb: [number,number,number] = d.positive ? [34, 139, 34] : [204, 0, 0];
        checkPage(7);
        doc.setFont("helvetica", "normal");
        doc.setFontSize(11);
        doc.setTextColor(0, 0, 0);
        doc.text(`${i + 1}.  ${d.label}`, marginL, y);
        doc.setTextColor(...rgb);
        doc.text(`${d.value}  (${direction})`, marginL + 75, y);
        y += 6;
      });
      y += 1;
      para(`Baseline: ${company.trendValues[0]}% → Final score: ${company.riskPct}%`, 10, [100, 100, 100]);

      // ── SECTION 4 — Risk trend ───────────────────────────────────────────
      sectionHeader("4.  Risk trend — 8 quarters");
      const tv = company.trendValues;
      const row1 = `${QUARTERS[0]}: ${tv[0]}%   ${QUARTERS[1]}: ${tv[1]}%   ${QUARTERS[2]}: ${tv[2]}%   ${QUARTERS[3]}: ${tv[3]}%`;
      const row2 = `${QUARTERS[4]}: ${tv[4]}%   ${QUARTERS[5]}: ${tv[5]}%   ${QUARTERS[6]}: ${tv[6]}%   ${QUARTERS[7]}: ${tv[7]}%`;
      line(row1, 11, "normal", [0, 0, 0]);
      line(row2, 11, "normal", [0, 0, 0]);
      y += 1;
      para(`Crossed distress threshold (65%) in Q2 '24`, 10, [100, 100, 100]);
      para(`Estimated time to distress: ${company.survivalTime} (confidence: ${company.survivalConfidence} probability within 12 months)`, 10, [100, 100, 100]);

      // ── SECTION 5 — MD&A ─────────────────────────────────────────────────
      sectionHeader(`5.  MD&A filing analysis — 10-K filed ${company.mdaFilingDate}`);
      const mdaLines = [
        "• GOING CONCERN: Filing contains 'substantial doubt' and 'going concern' language",
        "• UNCERTAINTY: Uncertainty language frequency +62% vs prior year. Hedging phrases up 3.1x",
        "• BOILERPLATE: Similarity score dropped from 78% to 34% — significant new risk language",
        `• TONE SHIFT: Sentiment trajectory: 0.12 → -0.31 → ${company.sentimentScore} over last 3 filings`,
        "• AUDITOR: Changed from Deloitte to regional firm",
      ];
      for (const l of mdaLines) {
        para(l, 11);
      }
      y += 1;
      para(`Tone trajectory: 2023 (0.12) → 2024 (-0.31) → 2025 (${company.sentimentScore})`, 10, [100, 100, 100]);

      // ── SECTION 6 — Peer comparison ──────────────────────────────────────
      sectionHeader(`6.  Sector peer comparison — ${company.sector}`);
      const allPeers = [
        { ticker: company.ticker, riskPct: company.riskPct, isSelf: true },
        ...company.peers.map((p) => ({ ...p, isSelf: false })),
      ].sort((a, b) => b.riskPct - a.riskPct);

      for (const p of allPeers) {
        checkPage(7);
        doc.setFont("helvetica", p.isSelf ? "bold" : "normal");
        doc.setFontSize(11);
        doc.setTextColor(0, 0, 0);
        const suffix = p.isSelf ? "  (this company)" : "";
        doc.text(`${p.ticker}:`, marginL, y);
        doc.text(`${p.riskPct}%${suffix}`, marginL + 30, y);
        y += 6;
      }
      y += 1;
      const peerAvg = company.peers.reduce((s, p) => s + p.riskPct, 0) / company.peers.length;
      const maxPeer = Math.max(...company.peers.map((p) => p.riskPct));
      const insight =
        company.riskPct > maxPeer
          ? `${company.ticker}'s risk score is significantly above sector average, suggesting company-specific distress rather than industry-wide pressure.`
          : Math.abs(company.riskPct - peerAvg) <= 10
          ? "Risk level is in line with sector peers — monitor for industry-wide trends."
          : "Risk score is below sector average — relatively strong position within the sector.";
      para(insight, 10, [100, 100, 100]);

      // ── FOOTER ───────────────────────────────────────────────────────────
      const totalPages = doc.getNumberOfPages();
      for (let i = 1; i <= totalPages; i++) {
        doc.setPage(i);
        doc.setFont("helvetica", "normal");
        doc.setFontSize(8);
        doc.setTextColor(150, 150, 150);
        doc.text(
          "Generated by FairShield  |  Confidential — for internal use only",
          pageW / 2,
          pageH - 10,
          { align: "center" }
        );
      }

      doc.save(`FairShield_${ticker}_Report.pdf`);
    } finally {
      setExporting(false);
    }
  }

  if (!company) {
    return (
      <div className="flex flex-col min-h-screen bg-[#f5f5f0]">
        <TopNav />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="text-[22px] font-semibold text-[#1a1a1a] mb-2">Company not found</div>
            <Link href="/" className="text-[13px] text-[#2563eb] hover:underline">
              ← Back to portfolio
            </Link>
          </div>
        </main>
      </div>
    );
  }

  const thresholdPx = (DISTRESS_THRESHOLD / 100) * CHART_HEIGHT;

  const signalBanner = (() => {
    if (company.divergenceStatus === "aligned-distress") {
      return { bg: "#fef2f2", text: "#991b1b", dot: "#dc2626" };
    } else if (company.divergenceStatus === "aligned-low") {
      return { bg: "#f0fdf4", text: "#16a34a", dot: "#16a34a" };
    } else {
      return { bg: "#fffbeb", text: "#92400e", dot: "#d97706" };
    }
  })();

  const tierColors: Record<string, { bg: string; text: string }> = {
    Critical: { bg: "#fef2f2", text: "#991b1b" },
    Distressed: { bg: "#fef2f2", text: "#dc2626" },
    Watch: { bg: "#fffbeb", text: "#d97706" },
    Safe: { bg: "#f0fdf4", text: "#16a34a" },
  };
  const tierStyle = tierColors[company.tier] || tierColors["Safe"];

  return (
    <>
      <title>FairShield — {company.name}</title>
      <div className="flex flex-col min-h-screen bg-[#f5f5f0]">
        <TopNav activeTicker={ticker} />
        <div className="flex flex-1 overflow-hidden">
          {/* Sidebar with watchlist active state */}
          <aside className="w-[240px] bg-white border-r border-[#e8e5e0] shrink-0 overflow-y-auto px-4 py-6">
            <div className="mb-6">
              <label className="block text-[11px] uppercase tracking-[0.5px] text-[#9a9a9a] mb-2">
                Search
              </label>
              <input
                type="text"
                placeholder="Ticker or name..."
                className="w-full bg-white border border-[#e8e5e0] rounded-[8px] px-[10px] py-[8px] text-[13px] outline-none focus:border-[#2563eb]"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    const q = (e.target as HTMLInputElement).value.trim().toUpperCase();
                    if (COMPANIES[q]) navigate(`/company/${q}`);
                  }
                }}
              />
            </div>

            <div className="mb-6">
              <label className="block text-[11px] uppercase tracking-[0.5px] text-[#9a9a9a] mb-2 mt-2">
                Watchlist
              </label>
              <div className="flex flex-col">
                {WATCHLIST_TICKERS.map((t) => {
                  const co = COMPANIES[t];
                  const isActive = t === ticker;
                  return (
                    <Link
                      key={t}
                      href={`/company/${t}`}
                      className="flex items-center justify-between py-3 border-b border-[#f0eeea] cursor-pointer"
                      style={{
                        backgroundColor: isActive ? "#f0f0eb" : undefined,
                        borderLeft: isActive ? "3px solid #2563eb" : "3px solid transparent",
                        paddingLeft: isActive ? "9px" : "0px",
                      }}
                      onMouseEnter={(e) => {
                        if (!isActive) (e.currentTarget as HTMLElement).style.backgroundColor = "#fafaf7";
                      }}
                      onMouseLeave={(e) => {
                        if (!isActive) (e.currentTarget as HTMLElement).style.backgroundColor = "";
                      }}
                    >
                      <div className="flex flex-col">
                        <span className="text-[13px] font-semibold text-[#1a1a1a]">{t}</span>
                        <span className="text-[12px] text-[#6b6b6b]">{co.name}</span>
                      </div>
                      <RiskBadge tier={co.tier} />
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="mt-6">
              <label className="block text-[11px] uppercase tracking-[0.5px] text-[#9a9a9a] mb-2">
                Bulk Upload
              </label>
              <div className="border border-dashed border-[#d0cdc7] rounded-[8px] bg-[#fafaf7] py-6 flex items-center justify-center cursor-pointer hover:bg-[#f0eeea]">
                <span className="text-[12px] text-[#9a9a9a]">Drop CSV of tickers</span>
              </div>
            </div>
          </aside>

          {/* Main content */}
          <main className="flex-1 overflow-y-auto p-6 bg-[#f5f5f0]">
            <div className="mb-4">
              <Link href="/" className="text-[13px] text-[#2563eb] hover:underline">
                ← Back to portfolio
              </Link>
            </div>

            {/* Company header */}
            <div
              className="flex items-start justify-between pb-5 mb-5"
              style={{ borderBottom: "1px solid #e8e5e0" }}
            >
              <div>
                <h1 className="text-[22px] font-semibold text-[#1a1a1a]">{company.name}</h1>
                <div className="text-[13px] text-[#9a9a9a] mt-1">
                  {ticker} · {company.sector} · Updated {company.updatedDate}
                </div>
              </div>
              <div
                className="rounded-[12px] px-5 py-3 flex flex-col items-center shrink-0"
                style={{ backgroundColor: tierStyle.bg }}
              >
                <span className="text-[24px] font-semibold" style={{ color: tierStyle.text }}>
                  {company.riskPct}%
                </span>
                <span
                  className="text-[12px] uppercase mt-1 tracking-wide font-medium"
                  style={{ color: tierStyle.text }}
                >
                  {company.tier}
                </span>
              </div>
            </div>

            {/* Row 1 — Financial snapshot */}
            <div className="flex gap-4 mb-6">
              <MetricCard
                label="Liquidity"
                value={company.liquidity}
                accentColor={company.liquidityNegative ? "negative" : "neutral"}
              />
              <MetricCard
                label="Leverage"
                value={company.leverage}
                valueColor={company.leverageNegative ? "text-[#dc2626]" : "text-[#1a1a1a]"}
                accentColor={company.leverageNegative ? "negative" : "positive"}
              />
              <MetricCard
                label="Net margin"
                value={company.netMargin}
                valueColor={company.netMarginNegative ? "text-[#dc2626]" : "text-[#16a34a]"}
                accentColor={company.netMarginNegative ? "negative" : "positive"}
              />
              <MetricCard
                label="Cash flow"
                value={company.cashFlow}
                valueColor={company.cashFlowNegative ? "text-[#dc2626]" : "text-[#16a34a]"}
                accentColor={company.cashFlowNegative ? "negative" : "positive"}
              />
            </div>

            {/* Row 2 — Executive summary */}
            <div className="bg-white p-6 rounded-[12px] shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#e8e5e0] mb-6">
              <h2 className="text-[14px] font-semibold text-[#1a1a1a]">Executive summary</h2>
              <div className="bg-[#fafaf7] rounded-[8px] p-4 mt-3">
                <p className="text-[13px] leading-[1.65] text-[#6b6b6b]">
                  <strong className="font-semibold text-[#1a1a1a]">{company.summaryLead}</strong>
                  {company.summaryBody}
                </p>
              </div>
              <div
                className="rounded-[8px] p-3 mt-3 flex items-start gap-2"
                style={{ backgroundColor: signalBanner.bg }}
              >
                <div
                  className="w-2 h-2 rounded-full mt-[6px] shrink-0"
                  style={{ backgroundColor: signalBanner.dot }}
                />
                <p className="text-[13px]" style={{ color: signalBanner.text }}>
                  <strong className="font-semibold">Signal divergence:</strong> {company.signalText}
                </p>
              </div>
            </div>

            {/* Row 3 — SHAP + Risk Trend + Peer Comparison */}
            <div className="flex gap-4 mb-6">
              {/* SHAP card */}
              <div className="flex-1 bg-white p-6 rounded-[12px] shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#e8e5e0]">
                <h2 className="text-[14px] font-semibold text-[#1a1a1a] mb-4">SHAP risk drivers</h2>
                <div className="flex flex-col gap-3">
                  {company.shapDrivers.map((driver, i) => (
                    <div key={i} className="flex items-center">
                      <div className="min-w-[165px] text-[12px] text-[#9a9a9a] truncate pr-2">
                        {driver.label}
                      </div>
                      <div className="flex-1 h-[8px] bg-[#f0eeea] rounded-[4px] overflow-hidden relative mr-3">
                        <div
                          className="absolute top-0 bottom-0 left-0 rounded-[4px]"
                          style={{
                            width: `${driver.widthPct}%`,
                            backgroundColor: driver.positive ? "#16a34a" : "#dc2626",
                          }}
                        />
                      </div>
                      <div
                        className="text-[13px] font-semibold w-[48px] text-right"
                        style={{ color: driver.positive ? "#16a34a" : "#dc2626" }}
                      >
                        {driver.value}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="text-[12px] text-[#9a9a9a] mt-4 pt-4 border-t border-[#f0eeea]">
                  Baseline: {company.trendValues[0]}% → Final score: {company.riskPct}%
                </div>
              </div>

              {/* Risk trend card */}
              <div className="flex-1 bg-white p-6 rounded-[12px] shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#e8e5e0] flex flex-col">
                <h2 className="text-[14px] font-semibold text-[#1a1a1a] mb-4">
                  Risk trend — 8 quarters
                </h2>

                <div className="relative" style={{ height: `${CHART_HEIGHT}px`, marginBottom: "4px" }}>
                  {/* Distress threshold line */}
                  <div
                    className="absolute left-0 right-0 flex items-center pointer-events-none"
                    style={{
                      bottom: `${thresholdPx}px`,
                      zIndex: 10,
                    }}
                  >
                    <div
                      style={{
                        flex: 1,
                        height: "1px",
                        borderTop: "1px dashed #dc2626",
                        opacity: 0.4,
                      }}
                    />
                    <span
                      style={{
                        fontSize: "10px",
                        color: "#dc2626",
                        opacity: 0.7,
                        whiteSpace: "nowrap",
                        paddingLeft: "4px",
                      }}
                    >
                      Distress threshold
                    </span>
                  </div>

                  {/* Bars */}
                  <div className="absolute inset-0 flex items-end gap-[6px]">
                    {company.trendValues.map((v, i) => {
                      const barHeight = Math.round((v / 100) * CHART_HEIGHT);
                      const barColor = v >= 40 ? "#dc2626" : "#d97706";
                      return (
                        <div key={i} className="flex-1 flex flex-col justify-end h-full">
                          <div
                            style={{
                              height: `${barHeight}px`,
                              backgroundColor: barColor,
                              borderRadius: "3px 3px 0 0",
                              minHeight: "3px",
                            }}
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Quarter labels */}
                <div className="flex gap-[6px] mb-3">
                  {QUARTERS.map((q, i) => (
                    <div key={i} className="flex-1 text-center">
                      <span className="text-[11px] text-[#9a9a9a]">{q}</span>
                    </div>
                  ))}
                </div>

                <div className="text-[12px] text-[#9a9a9a] mb-4">
                  Crossed distress threshold (65%) in Q2 '24
                </div>

                <div className="mt-auto">
                  <h3 className="text-[13px] font-semibold text-[#1a1a1a] mb-1">Survival analysis</h3>
                  <div className="text-[13px] text-[#6b6b6b] leading-[1.6]">
                    <div>
                      Estimated time to distress:{" "}
                      <span className="font-semibold text-[#dc2626]">{company.survivalTime}</span>
                    </div>
                    <div>
                      Confidence interval:{" "}
                      <span className="font-semibold text-[#1a1a1a]">{company.survivalConfidence}</span>{" "}
                      probability within 12 months
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* Row 4 — MD&A Analysis */}
            <div className="bg-white rounded-[12px] shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#e8e5e0] mb-6">
              <div className="p-6 border-b border-[#f0eeea]">
                <h2 className="text-[14px] font-semibold text-[#1a1a1a]">
                  MD&A analysis — 10-K filed {company.mdaFilingDate}
                </h2>
              </div>

              <div className="flex flex-col">
                <div className="flex items-start gap-4 p-4 border-b border-[#f0eeea]">
                  <span className="bg-[#fef2f2] text-[#dc2626] text-[11px] font-medium px-2 py-[2px] rounded-[4px] shrink-0 w-[100px] text-center mt-[2px]">
                    Going concern
                  </span>
                  <p className="text-[13px] text-[#6b6b6b] leading-[1.5]">
                    The filing contains: "...raise{" "}
                    <span className="bg-[#fef2f2] text-[#dc2626] px-1 py-[2px] rounded-[3px]">
                      substantial doubt
                    </span>{" "}
                    about our ability to continue as a{" "}
                    <span className="bg-[#fef2f2] text-[#dc2626] px-1 py-[2px] rounded-[3px]">
                      going concern
                    </span>
                    ..."
                  </p>
                </div>

                <div className="flex items-start gap-4 p-4 border-b border-[#f0eeea]">
                  <span className="bg-[#fef2f2] text-[#dc2626] text-[11px] font-medium px-2 py-[2px] rounded-[4px] shrink-0 w-[100px] text-center mt-[2px]">
                    Uncertainty
                  </span>
                  <p className="text-[13px] text-[#6b6b6b] leading-[1.5]">
                    Uncertainty language frequency:{" "}
                    <strong className="font-semibold text-[#1a1a1a]">+62%</strong> vs prior year
                    filing. Hedging phrases up{" "}
                    <strong className="font-semibold text-[#1a1a1a]">3.1x</strong>.
                  </p>
                </div>

                <div className="flex items-start gap-4 p-4 border-b border-[#f0eeea]">
                  <span className="bg-[#fffbeb] text-[#d97706] text-[11px] font-medium px-2 py-[2px] rounded-[4px] shrink-0 w-[100px] text-center mt-[2px]">
                    Boilerplate
                  </span>
                  <p className="text-[13px] text-[#6b6b6b] leading-[1.5]">
                    Boilerplate similarity score:{" "}
                    <strong className="font-semibold text-[#1a1a1a]">34%</strong> (down from{" "}
                    <strong className="font-semibold text-[#1a1a1a]">78%</strong> in prior year —
                    significant new risk language added).
                  </p>
                </div>

                <div className="flex items-start gap-4 p-4 border-b border-[#f0eeea]">
                  <span className="bg-[#fffbeb] text-[#d97706] text-[11px] font-medium px-2 py-[2px] rounded-[4px] shrink-0 w-[100px] text-center mt-[2px]">
                    Tone shift
                  </span>
                  <p className="text-[13px] text-[#6b6b6b] leading-[1.5]">
                    Sentiment trajectory: 0.12 → -0.31 →{" "}
                    <strong className="font-semibold text-[#dc2626]">-0.71</strong> over last 3
                    annual filings.
                  </p>
                </div>

                <div className="flex items-start gap-4 p-4">
                  <span className="bg-[#eff6ff] text-[#2563eb] text-[11px] font-medium px-2 py-[2px] rounded-[4px] shrink-0 w-[100px] text-center mt-[2px]">
                    Auditor
                  </span>
                  <p className="text-[13px] text-[#6b6b6b] leading-[1.5]">
                    Auditor changed from Deloitte to regional firm (flagged — correlated with
                    elevated risk).
                  </p>
                </div>
              </div>

              {/* Tone timeline */}
              <div className="p-6 border-t border-[#f0eeea]">
                <h3 className="text-[13px] font-semibold text-[#1a1a1a] mb-5">Tone timeline</h3>
                <div className="relative flex items-start max-w-[360px]">
                  {/* Connecting lines */}
                  <div
                    className="absolute"
                    style={{
                      top: "28px",
                      left: "calc(16.66% + 5px)",
                      right: "calc(16.66% + 5px)",
                      height: "2px",
                      backgroundColor: "#e8e5e0",
                      zIndex: 0,
                    }}
                  />

                  {[
                    { year: "2023", value: "0.12", dot: "#9a9a9a", valColor: "#9a9a9a" },
                    { year: "2024", value: "-0.31", dot: "#d97706", valColor: "#d97706" },
                    { year: "2025", value: "-0.71", dot: "#dc2626", valColor: "#dc2626" },
                  ].map((pt, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center relative z-10">
                      <span
                        className="text-[12px] font-medium mb-1"
                        style={{ color: pt.valColor }}
                      >
                        {pt.value}
                      </span>
                      <div
                        className="rounded-full ring-4 ring-white"
                        style={{
                          width: "10px",
                          height: "10px",
                          backgroundColor: pt.dot,
                        }}
                      />
                      <span className="text-[11px] text-[#9a9a9a] mt-1">{pt.year}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Row 5 — Peer comparison */}
            <PeerComparisonCard company={company} />

            {/* Action buttons */}
            <div className="flex items-center gap-2 mb-8">
              <button
                onClick={handleExportPDF}
                disabled={exporting}
                className="text-[13px] font-medium px-5 py-[10px] rounded-[6px] transition-colors"
                style={{
                  backgroundColor: exporting ? "#9ca3af" : "#2563eb",
                  color: "white",
                  cursor: exporting ? "not-allowed" : "pointer",
                }}
              >
                {exporting ? "Generating…" : "Export PDF report"}
              </button>
              <button className="border border-[#d0cdc7] text-[#6b6b6b] bg-transparent text-[13px] font-medium px-5 py-[10px] rounded-[6px] hover:bg-white transition-colors">
                Add to watchlist
              </button>
              <button className="border border-[#d0cdc7] text-[#6b6b6b] bg-transparent text-[13px] font-medium px-5 py-[10px] rounded-[6px] hover:bg-white transition-colors">
                View raw filing
              </button>
            </div>
          </main>
        </div>
      </div>
    </>
  );
}

