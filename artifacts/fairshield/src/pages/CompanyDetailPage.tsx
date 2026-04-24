import React from "react";
import { Link, useParams } from "wouter";
import { TopNav } from "@/components/TopNav";
import { MetricCard } from "@/components/MetricCard";

export default function CompanyDetailPage() {
  const params = useParams();
  const ticker = params.ticker?.toUpperCase() || "BMTM";

  return (
    <div className="flex flex-col min-h-screen bg-[#f5f5f0]">
      <TopNav />
      <main className="flex-1 max-w-[1000px] w-full mx-auto p-6">
        <div className="mb-6">
          <Link href="/" className="text-[13px] text-[#2563eb] hover:underline">
            ← Back to portfolio
          </Link>
        </div>

        <div className="flex items-start justify-between mb-6">
          <div>
            <h1 className="text-[22px] font-semibold text-[#1a1a1a]">Bit Brother Limited</h1>
            <div className="text-[13px] text-[#9a9a9a] mt-1">{ticker} · Technology · Updated 2025-07-31</div>
          </div>
          <div className="bg-[#fef2f2] rounded-[12px] px-5 py-3 flex flex-col items-center">
            <span className="text-[24px] font-semibold text-[#991b1b]">86%</span>
            <span className="text-[12px] uppercase text-[#991b1b] mt-1 tracking-wide">Critical</span>
          </div>
        </div>

        <div className="flex gap-4 mb-6">
          <MetricCard label="Liquidity" value="0.42x" />
          <MetricCard label="Leverage" value="4.2x" valueColor="text-[#dc2626]" />
          <MetricCard label="Net margin" value="-34%" valueColor="text-[#dc2626]" />
          <MetricCard label="Cash flow" value="-$12M" valueColor="text-[#dc2626]" />
        </div>

        <div className="bg-white p-6 rounded-[12px] shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#e8e5e0] mb-6">
          <h2 className="text-[14px] font-semibold text-[#1a1a1a]">Executive summary</h2>
          <div className="bg-[#fafaf7] rounded-[8px] p-4 mt-3">
            <p className="text-[13px] leading-[1.65] text-[#6b6b6b]">
              <strong className="font-semibold text-[#1a1a1a]">High probability of financial distress within 12 months.</strong> The model scores BMTM at 86% bankruptcy risk, driven primarily by deteriorating liquidity (current ratio 0.42x, below the 1.0x safety threshold) and elevated leverage. MD&A analysis flags <strong className="font-semibold text-[#1a1a1a]">going concern language</strong> in the most recent 10-K filing, consistent with the financial model's assessment. Recommend escalation to credit committee.
            </p>
          </div>
          <div className="bg-[#fef2f2] rounded-[8px] p-3 mt-3 flex items-start gap-2">
            <div className="w-2 h-2 rounded-full bg-[#dc2626] mt-[6px] shrink-0"></div>
            <p className="text-[13px] text-[#991b1b]">
              <strong className="font-semibold">Signal divergence:</strong> Financial model (<strong className="font-semibold">86%</strong>) and MD&A sentiment (<strong className="font-semibold">-0.71</strong>) both indicate high risk — signals aligned on distress.
            </p>
          </div>
        </div>

        <div className="flex gap-4 mb-6">
          <div className="flex-1 bg-white p-6 rounded-[12px] shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#e8e5e0]">
            <h2 className="text-[14px] font-semibold text-[#1a1a1a] mb-4">SHAP risk drivers</h2>
            <div className="flex flex-col gap-3">
              {[
                { label: "current_ratio", width: "72%", color: "#dc2626", val: "+18.2%", colorClass: "text-[#dc2626]" },
                { label: "debt_to_assets", width: "58%", color: "#dc2626", val: "+14.6%", colorClass: "text-[#dc2626]" },
                { label: "net_income_ratio", width: "45%", color: "#dc2626", val: "+11.3%", colorClass: "text-[#dc2626]" },
                { label: "working_capital_ratio", width: "35%", color: "#dc2626", val: "+8.8%", colorClass: "text-[#dc2626]" },
                { label: "retained_earnings_ratio", width: "20%", color: "#16a34a", val: "-5.1%", colorClass: "text-[#16a34a]" },
              ].map((row, i) => (
                <div key={i} className="flex items-center">
                  <div className="min-w-[160px] text-[12px] text-[#9a9a9a] truncate pr-2">{row.label}</div>
                  <div className="flex-1 h-[8px] bg-[#f0eeea] rounded-[4px] overflow-hidden relative mr-3">
                    <div className="absolute top-0 bottom-0 left-0 rounded-[4px]" style={{ width: row.width, backgroundColor: row.color }}></div>
                  </div>
                  <div className={`text-[13px] font-semibold w-[45px] text-right ${row.colorClass}`}>{row.val}</div>
                </div>
              ))}
            </div>
            <div className="text-[12px] text-[#9a9a9a] mt-4 pt-4 border-t border-[#f0eeea]">
              Baseline: 18% → Final score: 86%
            </div>
          </div>

          <div className="flex-1 bg-white p-6 rounded-[12px] shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#e8e5e0] flex flex-col">
            <h2 className="text-[14px] font-semibold text-[#1a1a1a] mb-4">Risk trend — 8 quarters</h2>
            <div className="w-full h-[120px] flex items-end gap-1 mb-2">
              {[
                { h: "18%", q: "Q1'23", v: 18 },
                { h: "22%", q: "Q2'23", v: 22 },
                { h: "26%", q: "Q3'23", v: 26 },
                { h: "34%", q: "Q4'23", v: 34 },
                { h: "42%", q: "Q1'24", v: 42 },
                { h: "55%", q: "Q2'24", v: 55 },
                { h: "64%", q: "Q3'24", v: 64 },
                { h: "86%", q: "Q4'24", v: 86 },
              ].map((bar, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full flex-1 flex items-end">
                    <div 
                      className="w-full rounded-t-[4px] min-h-[4px]" 
                      style={{ height: bar.h, backgroundColor: bar.v >= 40 ? "#dc2626" : "#d97706" }}
                    ></div>
                  </div>
                  <span className="text-[11px] text-[#9a9a9a] text-center w-full block">{bar.q}</span>
                </div>
              ))}
            </div>
            <div className="text-[12px] text-[#9a9a9a] mb-4">Crossed distress threshold (65%) in Q2 '24</div>
            
            <div className="mt-auto">
              <h3 className="text-[13px] font-semibold text-[#1a1a1a] mb-1">Survival analysis</h3>
              <div className="text-[13px] text-[#6b6b6b] leading-[1.6]">
                <div>Estimated time to distress: <span className="font-semibold text-[#dc2626]">4–8 months</span></div>
                <div>Confidence interval: <span className="font-semibold text-[#1a1a1a]">72–91%</span> probability within 12 months</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-[12px] shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#e8e5e0] mb-4">
          <div className="p-6 border-b border-[#f0eeea]">
            <h2 className="text-[14px] font-semibold text-[#1a1a1a]">MD&A analysis — 10-K filed 2025-03-15</h2>
          </div>
          
          <div className="flex flex-col">
            <div className="flex items-start gap-4 p-4 border-b border-[#f0eeea]">
              <span className="bg-[#fef2f2] text-[#dc2626] text-[11px] font-medium px-2 py-[2px] rounded-[4px] shrink-0 w-[100px] text-center mt-[2px]">Going concern</span>
              <p className="text-[13px] text-[#6b6b6b] leading-[1.5]">
                The filing contains: "...raise <span className="bg-[#fef2f2] text-[#dc2626] px-1 py-[2px] rounded-[3px] mx-[2px]">substantial doubt</span> about our ability to continue as a <span className="bg-[#fef2f2] text-[#dc2626] px-1 py-[2px] rounded-[3px] mx-[2px]">going concern</span>..."
              </p>
            </div>
            
            <div className="flex items-start gap-4 p-4 border-b border-[#f0eeea]">
              <span className="bg-[#fef2f2] text-[#dc2626] text-[11px] font-medium px-2 py-[2px] rounded-[4px] shrink-0 w-[100px] text-center mt-[2px]">Uncertainty</span>
              <p className="text-[13px] text-[#6b6b6b] leading-[1.5]">
                Uncertainty language frequency: <strong className="font-semibold text-[#1a1a1a]">+62%</strong> vs prior year filing. Hedging phrases up <strong className="font-semibold text-[#1a1a1a]">3.1x</strong>.
              </p>
            </div>
            
            <div className="flex items-start gap-4 p-4 border-b border-[#f0eeea]">
              <span className="bg-[#fffbeb] text-[#d97706] text-[11px] font-medium px-2 py-[2px] rounded-[4px] shrink-0 w-[100px] text-center mt-[2px]">Boilerplate</span>
              <p className="text-[13px] text-[#6b6b6b] leading-[1.5]">
                Boilerplate similarity score: <strong className="font-semibold text-[#1a1a1a]">34%</strong> (down from <strong className="font-semibold text-[#1a1a1a]">78%</strong> in prior year — significant new risk language added).
              </p>
            </div>

            <div className="flex items-start gap-4 p-4 border-b border-[#f0eeea]">
              <span className="bg-[#fffbeb] text-[#d97706] text-[11px] font-medium px-2 py-[2px] rounded-[4px] shrink-0 w-[100px] text-center mt-[2px]">Tone shift</span>
              <p className="text-[13px] text-[#6b6b6b] leading-[1.5]">
                Sentiment trajectory: 0.12 → -0.31 → <strong className="font-semibold text-[#dc2626]">-0.71</strong> over last 3 annual filings.
              </p>
            </div>

            <div className="flex items-start gap-4 p-4 border-b border-[#f0eeea]">
              <span className="bg-[#eff6ff] text-[#2563eb] text-[11px] font-medium px-2 py-[2px] rounded-[4px] shrink-0 w-[100px] text-center mt-[2px]">Auditor</span>
              <p className="text-[13px] text-[#6b6b6b] leading-[1.5]">
                Auditor changed from Deloitte to regional firm (flagged — correlated with elevated risk).
              </p>
            </div>
          </div>

          <div className="p-6">
            <h3 className="text-[13px] font-semibold text-[#1a1a1a] mb-4">Tone timeline</h3>
            <div className="flex items-start max-w-[400px] relative">
              <div className="absolute top-[38px] left-[20px] right-[20px] h-[2px] bg-[#e8e5e0] z-0"></div>
              
              <div className="flex-1 flex flex-col items-center relative z-10">
                <span className="text-[12px] text-[#9a9a9a]">2023</span>
                <span className="text-[14px] font-medium text-[#1a1a1a] my-1">0.12</span>
                <div className="w-2 h-2 rounded-full bg-[#9a9a9a] ring-4 ring-white"></div>
              </div>
              
              <div className="flex-1 flex flex-col items-center relative z-10">
                <span className="text-[12px] text-[#9a9a9a]">2024</span>
                <span className="text-[14px] font-medium text-[#1a1a1a] my-1">-0.31</span>
                <div className="w-2 h-2 rounded-full bg-[#d97706] ring-4 ring-white"></div>
              </div>
              
              <div className="flex-1 flex flex-col items-center relative z-10">
                <span className="text-[12px] text-[#9a9a9a]">2025</span>
                <span className="text-[14px] font-medium text-[#1a1a1a] my-1">-0.71</span>
                <div className="w-2 h-2 rounded-full bg-[#dc2626] ring-4 ring-white"></div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 mt-6 pb-10">
          <button className="bg-[#2563eb] text-white text-[13px] font-medium px-5 py-[10px] rounded-[6px] hover:bg-[#1d4ed8] transition-colors">
            Export PDF report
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
  );
}
