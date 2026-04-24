import React, { useState } from "react";
import { Link, useParams } from "wouter";
import { jsPDF } from "jspdf";
import { TopNav } from "@/components/TopNav";
import { Sidebar } from "@/components/Sidebar";
import { MetricCard } from "@/components/MetricCard";
import { COMPANIES, QUARTERS } from "@/data/companies";

const CHART_HEIGHT = 120;
const DISTRESS_THRESHOLD = 65;

const TIER_COLORS: Record<string, { bg: string; text: string }> = {
  Critical:   { bg: "#fef2f2", text: "#991b1b" },
  Distressed: { bg: "#fef2f2", text: "#dc2626" },
  Watch:      { bg: "#fffbeb", text: "#d97706" },
  Safe:       { bg: "#f0fdf4", text: "#16a34a" },
};

export default function RiskAnalysisPage() {
  const params = useParams<{ ticker: string }>();
  const ticker = params.ticker?.toUpperCase() || "BMTM";
  const company = COMPANIES[ticker];
  const [exporting, setExporting] = useState(false);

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
  const thresholdPx = (DISTRESS_THRESHOLD / 100) * CHART_HEIGHT;

  const signalBanner = (() => {
    if (company.divergenceStatus === "aligned-distress") return { bg: "#fef2f2", text: "#991b1b", dot: "#dc2626" };
    if (company.divergenceStatus === "aligned-low")      return { bg: "#f0fdf4", text: "#16a34a", dot: "#16a34a" };
    return { bg: "#fffbeb", text: "#92400e", dot: "#d97706" };
  })();

  function handleExportPDF() {
    if (exporting) return;
    setExporting(true);
    try {
      const doc = new jsPDF({ unit: "mm", format: "letter", orientation: "portrait" });
      const marginL = 25, marginR = 25, marginTop = 20, marginBottom = 20;
      const pageW = 215.9, pageH = 279.4;
      const contentW = pageW - marginL - marginR;
      let y = marginTop;
      const tierColor: Record<string, [number, number, number]> = {
        Critical: [204, 0, 0], Distressed: [204, 0, 0], Watch: [180, 100, 0], Safe: [34, 139, 34],
      };
      const riskRgb = tierColor[company.tier] || [0, 0, 0];
      function checkPage(n = 10) { if (y + n > pageH - marginBottom) { doc.addPage(); y = marginTop; } }
      function line(text: string, size: number, style: "bold"|"normal", rgb: [number,number,number] = [0,0,0]) {
        checkPage(size * 0.35 + 3);
        doc.setFont("helvetica", style); doc.setFontSize(size); doc.setTextColor(...rgb);
        doc.text(text, marginL, y); y += size * 0.35 + 2;
      }
      function para(text: string, size: number, rgb: [number,number,number] = [0,0,0]) {
        doc.setFont("helvetica", "normal"); doc.setFontSize(size); doc.setTextColor(...rgb);
        for (const l of doc.splitTextToSize(text, contentW)) { checkPage(size * 0.35 + 2); doc.text(l, marginL, y); y += size * 0.35 + 1.5; }
        y += 1;
      }
      function rule() { checkPage(4); doc.setDrawColor(180,180,180); doc.setLineWidth(0.3); doc.line(marginL, y, pageW - marginR, y); y += 4; }
      function sec(n: string) { y += 3; checkPage(8); line(n, 12, "bold"); y += 1; }

      line("FairShield — Risk Assessment Report", 18, "bold"); rule();
      line(`${company.name} (${company.ticker})`, 14, "bold"); y += 1;
      line(`Sector: ${company.sector}  |  Report date: April 24, 2026  |  Data updated: ${company.updatedDate}`, 10, "normal", [100,100,100]); y += 1;
      doc.setFont("helvetica","bold"); doc.setFontSize(12); doc.setTextColor(...riskRgb);
      doc.text(`Risk score: ${company.riskPct}% — ${company.tier.toUpperCase()}`, marginL, y); y += 7; rule();

      sec("1.  Financial snapshot");
      for (const [label, val, neg] of [["Liquidity:", company.liquidity, company.liquidityNegative], ["Leverage:", company.leverage, company.leverageNegative], ["Net margin:", company.netMargin, company.netMarginNegative], ["Cash flow:", company.cashFlow, company.cashFlowNegative]] as [string,string,boolean][]) {
        checkPage(7); doc.setFont("helvetica","normal"); doc.setFontSize(11); doc.setTextColor(0,0,0); doc.text(label, marginL, y);
        doc.setTextColor(...(neg ? [204,0,0] : [0,0,0]) as [number,number,number]); doc.text(val, marginL+50, y); y += 6;
      }

      sec("2.  Executive summary");
      para(`${company.summaryLead}${company.summaryBody}`, 11);
      para(`Signal status: ${company.signalText}`, 10, [100,100,100]);

      sec("3.  Key risk drivers");
      company.shapDrivers.forEach((d, i) => {
        const rgb: [number,number,number] = d.positive ? [34,139,34] : [204,0,0];
        checkPage(7); doc.setFont("helvetica","normal"); doc.setFontSize(11); doc.setTextColor(0,0,0);
        doc.text(`${i+1}.  ${d.label}`, marginL, y); doc.setTextColor(...rgb);
        doc.text(`${d.value}  (${d.positive ? "reduces" : "increases"} risk)`, marginL+75, y); y += 6;
      });
      y += 1; para(`Baseline: ${company.trendValues[0]}% → Final score: ${company.riskPct}%`, 10, [100,100,100]);

      sec("4.  Risk trend — 8 quarters");
      const tv = company.trendValues;
      line(`${QUARTERS[0]}: ${tv[0]}%   ${QUARTERS[1]}: ${tv[1]}%   ${QUARTERS[2]}: ${tv[2]}%   ${QUARTERS[3]}: ${tv[3]}%`, 11, "normal");
      line(`${QUARTERS[4]}: ${tv[4]}%   ${QUARTERS[5]}: ${tv[5]}%   ${QUARTERS[6]}: ${tv[6]}%   ${QUARTERS[7]}: ${tv[7]}%`, 11, "normal");
      y += 1;
      para(`Estimated time to distress: ${company.survivalTime} (confidence: ${company.survivalConfidence} within 12 months)`, 10, [100,100,100]);

      sec("5.  MD&A filing analysis");
      for (const l of [
        "• GOING CONCERN: Filing contains 'substantial doubt' and 'going concern' language",
        "• UNCERTAINTY: Uncertainty language frequency +62% vs prior year. Hedging phrases up 3.1x",
        "• BOILERPLATE: Similarity score dropped from 78% to 34% — significant new risk language",
        `• TONE SHIFT: Sentiment trajectory: 0.12 → -0.31 → ${company.sentimentScore} over last 3 filings`,
        "• AUDITOR: Changed from Deloitte to regional firm",
      ]) para(l, 11);

      sec(`6.  Sector peer comparison — ${company.sector}`);
      const sorted = [{ ticker: company.ticker, riskPct: company.riskPct, isSelf: true }, ...company.peers.map(p => ({...p, isSelf: false}))].sort((a,b) => b.riskPct - a.riskPct);
      for (const p of sorted) {
        checkPage(7); doc.setFont("helvetica", p.isSelf ? "bold" : "normal"); doc.setFontSize(11); doc.setTextColor(0,0,0);
        doc.text(`${p.ticker}:`, marginL, y); doc.text(`${p.riskPct}%${p.isSelf ? "  (this company)" : ""}`, marginL+30, y); y += 6;
      }
      const peerAvg = company.peers.reduce((s,p) => s+p.riskPct, 0) / company.peers.length;
      const maxPeer = Math.max(...company.peers.map(p => p.riskPct));
      para(company.riskPct > maxPeer ? `${company.ticker}'s risk score is significantly above sector average, suggesting company-specific distress.` : Math.abs(company.riskPct - peerAvg) <= 10 ? "Risk level is in line with sector peers." : "Risk score is below sector average.", 10, [100,100,100]);

      const total = doc.getNumberOfPages();
      for (let i = 1; i <= total; i++) {
        doc.setPage(i); doc.setFont("helvetica","normal"); doc.setFontSize(8); doc.setTextColor(150,150,150);
        doc.text("Generated by FairShield  |  Confidential — for internal use only", pageW/2, pageH-10, { align: "center" });
      }
      doc.save(`FairShield_${ticker}_Report.pdf`);
    } finally {
      setExporting(false);
    }
  }

  return (
    <>
      <title>FairShield — Risk Analysis · {company.name}</title>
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
              <span className="text-[#1a1a1a]">Risk analysis</span>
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
              <span className="font-semibold text-[#1a1a1a]">Risk analysis</span>
              <span className="text-[#d0cdc7]">·</span>
              <Link href={`/mda/${ticker}`} className="text-[#2563eb] hover:underline">MD&A</Link>
              <span className="text-[#d0cdc7]">·</span>
              <Link href={`/peers/${ticker}`} className="text-[#2563eb] hover:underline">Peers</Link>
            </div>

            {/* Financial snapshot */}
            <div className="flex gap-4 mb-6">
              <MetricCard label="Liquidity" value={company.liquidity} accentColor={company.liquidityNegative ? "negative" : "neutral"} />
              <MetricCard label="Leverage" value={company.leverage} valueColor={company.leverageNegative ? "text-[#dc2626]" : "text-[#1a1a1a]"} accentColor={company.leverageNegative ? "negative" : "positive"} />
              <MetricCard label="Net margin" value={company.netMargin} valueColor={company.netMarginNegative ? "text-[#dc2626]" : "text-[#16a34a]"} accentColor={company.netMarginNegative ? "negative" : "positive"} />
              <MetricCard label="Cash flow" value={company.cashFlow} valueColor={company.cashFlowNegative ? "text-[#dc2626]" : "text-[#16a34a]"} accentColor={company.cashFlowNegative ? "negative" : "positive"} />
            </div>

            {/* Executive summary */}
            <div className="bg-white p-6 rounded-[12px] shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#e8e5e0] mb-6">
              <h2 className="text-[14px] font-semibold text-[#1a1a1a]">Executive summary</h2>
              <div className="bg-[#fafaf7] rounded-[8px] p-4 mt-3">
                <p className="text-[13px] leading-[1.65] text-[#6b6b6b]">
                  <strong className="font-semibold text-[#1a1a1a]">{company.summaryLead}</strong>
                  {company.summaryBody}
                </p>
              </div>
              <div className="rounded-[8px] p-3 mt-3 flex items-start gap-2" style={{ backgroundColor: signalBanner.bg }}>
                <div className="w-2 h-2 rounded-full mt-[6px] shrink-0" style={{ backgroundColor: signalBanner.dot }} />
                <p className="text-[13px]" style={{ color: signalBanner.text }}>
                  <strong className="font-semibold">Signal divergence:</strong> {company.signalText}
                </p>
              </div>
            </div>

            {/* SHAP + Risk Trend */}
            <div className="flex gap-4 mb-6">
              {/* SHAP */}
              <div className="flex-1 bg-white p-6 rounded-[12px] shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#e8e5e0]">
                <h2 className="text-[14px] font-semibold text-[#1a1a1a] mb-4">SHAP risk drivers</h2>
                <div className="flex flex-col gap-3">
                  {company.shapDrivers.map((driver, i) => (
                    <div key={i} className="flex items-center">
                      <div className="min-w-[165px] text-[12px] text-[#9a9a9a] truncate pr-2">{driver.label}</div>
                      <div className="flex-1 h-[8px] bg-[#f0eeea] rounded-[4px] overflow-hidden relative mr-3">
                        <div className="absolute top-0 bottom-0 left-0 rounded-[4px]" style={{ width: `${driver.widthPct}%`, backgroundColor: driver.positive ? "#16a34a" : "#dc2626" }} />
                      </div>
                      <div className="text-[13px] font-semibold w-[48px] text-right" style={{ color: driver.positive ? "#16a34a" : "#dc2626" }}>{driver.value}</div>
                    </div>
                  ))}
                </div>
                <div className="text-[12px] text-[#9a9a9a] mt-4 pt-4 border-t border-[#f0eeea]">
                  Baseline: {company.trendValues[0]}% → Final score: {company.riskPct}%
                </div>
              </div>

              {/* Risk trend */}
              <div className="flex-1 bg-white p-6 rounded-[12px] shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#e8e5e0] flex flex-col">
                <h2 className="text-[14px] font-semibold text-[#1a1a1a] mb-4">Risk trend — 8 quarters</h2>
                <div className="relative" style={{ height: `${CHART_HEIGHT}px`, marginBottom: "4px" }}>
                  <div className="absolute left-0 right-0 flex items-center pointer-events-none" style={{ bottom: `${thresholdPx}px`, zIndex: 10 }}>
                    <div style={{ flex: 1, height: "1px", borderTop: "1px dashed #dc2626", opacity: 0.4 }} />
                    <span style={{ fontSize: "10px", color: "#dc2626", opacity: 0.7, whiteSpace: "nowrap", paddingLeft: "4px" }}>Distress threshold</span>
                  </div>
                  <div className="absolute inset-0 flex items-end gap-[6px]">
                    {company.trendValues.map((v, i) => (
                      <div key={i} className="flex-1 flex flex-col justify-end h-full">
                        <div style={{ height: `${Math.round((v / 100) * CHART_HEIGHT)}px`, backgroundColor: v >= 40 ? "#dc2626" : "#d97706", borderRadius: "3px 3px 0 0", minHeight: "3px" }} />
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex gap-[6px] mb-3">
                  {QUARTERS.map((q, i) => (
                    <div key={i} className="flex-1 text-center"><span className="text-[11px] text-[#9a9a9a]">{q}</span></div>
                  ))}
                </div>
                <div className="text-[12px] text-[#9a9a9a] mb-4">Crossed distress threshold (65%) in Q2 '24</div>
                <div className="mt-auto">
                  <h3 className="text-[13px] font-semibold text-[#1a1a1a] mb-1">Survival analysis</h3>
                  <div className="text-[13px] text-[#6b6b6b] leading-[1.6]">
                    <div>Estimated time to distress: <span className="font-semibold text-[#dc2626]">{company.survivalTime}</span></div>
                    <div>Confidence interval: <span className="font-semibold text-[#1a1a1a]">{company.survivalConfidence}</span> probability within 12 months</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex items-center gap-2 mb-8">
              <button
                onClick={handleExportPDF}
                disabled={exporting}
                className="text-[13px] font-medium px-5 py-[10px] rounded-[6px] transition-colors"
                style={{ backgroundColor: exporting ? "#9ca3af" : "#2563eb", color: "white", cursor: exporting ? "not-allowed" : "pointer" }}
              >
                {exporting ? "Generating…" : "Export PDF report"}
              </button>
              <button className="border border-[#d0cdc7] text-[#6b6b6b] bg-transparent text-[13px] font-medium px-5 py-[10px] rounded-[6px] hover:bg-white transition-colors">
                Add to watchlist
              </button>
              <Link href={`/mda/${ticker}`} className="border border-[#d0cdc7] text-[#6b6b6b] bg-transparent text-[13px] font-medium px-5 py-[10px] rounded-[6px] hover:bg-white transition-colors">
                View MD&A analysis →
              </Link>
            </div>

          </main>
        </div>
      </div>
    </>
  );
}
