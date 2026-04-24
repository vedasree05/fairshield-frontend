import React from "react";
import { Link } from "wouter";
import { TopNav } from "@/components/TopNav";
import { MetricCard } from "@/components/MetricCard";
import { RiskBadge } from "@/components/RiskBadge";

const WATCHLIST = [
  { ticker: "BMTM", name: "Bit Brother Limited", tier: "Critical" },
  { ticker: "ACME", name: "Acme Holdings", tier: "Distressed" },
  { ticker: "OIBRQ", name: "Oi S.A.", tier: "Watch" },
  { ticker: "RHNO", name: "Rhino Innovations", tier: "Safe" },
  { ticker: "ZETA", name: "Zeta Corp", tier: "Safe" },
];

const ALERTS = [
  { color: "#dc2626", ticker: "BMTM", desc: "Going concern language detected in latest 10-K", time: "2h ago" },
  { color: "#dc2626", ticker: "ACME", desc: "Risk tier changed: Watch → Distressed", time: "5h ago" },
  { color: "#d97706", ticker: "OIBRQ", desc: "Sentiment shift: MD&A uncertainty language +38%", time: "1d ago" },
  { color: "#d97706", ticker: "BMTM", desc: "Current ratio dropped below 1.0x threshold", time: "1d ago" },
  { color: "#2563eb", ticker: "ZETA", desc: "Auditor change flagged in latest filing", time: "3d ago" },
];

const TABLE_DATA = [
  { ticker: "BMTM", name: "Bit Brother Ltd", score: "86%", tier: "Critical", delta: "+12%", deltaUp: true, signal: "Going concern language" },
  { ticker: "ACME", name: "Acme Holdings", score: "68%", tier: "Distressed", delta: "+22%", deltaUp: true, signal: "Leverage ratio 4.2x" },
  { ticker: "OIBRQ", name: "Oi S.A.", score: "32%", tier: "Watch", delta: "+5%", deltaUp: true, signal: "Sentiment divergence" },
  { ticker: "RHNO", name: "Rhino Innovations", score: "5%", tier: "Safe", delta: "-2%", deltaUp: false, signal: "—" },
  { ticker: "ZETA", name: "Zeta Corp", score: "8%", tier: "Safe", delta: "-1%", deltaUp: false, signal: "Auditor change" },
];

export default function PortfolioPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#f5f5f0]">
      <TopNav />
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-[240px] bg-white border-r border-[#e8e5e0] shrink-0 overflow-y-auto px-4 py-6">
          <div className="mb-6">
            <label className="block text-[11px] uppercase tracking-[0.5px] text-[#9a9a9a] mb-2">Search</label>
            <input 
              type="text" 
              placeholder="Ticker or name..." 
              className="w-full bg-white border border-[#e8e5e0] rounded-[8px] px-[10px] py-[8px] text-[13px] outline-none focus:border-[#2563eb]"
            />
          </div>

          <div className="mb-6">
            <label className="block text-[11px] uppercase tracking-[0.5px] text-[#9a9a9a] mb-2 mt-6">Watchlist</label>
            <div className="flex flex-col">
              {WATCHLIST.map((co, i) => (
                <Link key={i} href={`/company/${co.ticker}`} className="flex items-center justify-between py-3 border-b border-[#f0eeea] hover:bg-[#fafaf7] cursor-pointer group">
                  <div className="flex flex-col">
                    <span className="text-[13px] font-semibold text-[#1a1a1a]">{co.ticker}</span>
                    <span className="text-[12px] text-[#6b6b6b]">{co.name}</span>
                  </div>
                  <RiskBadge tier={co.tier as any} />
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <label className="block text-[11px] uppercase tracking-[0.5px] text-[#9a9a9a] mb-2">Bulk Upload</label>
            <div className="border border-dashed border-[#d0cdc7] rounded-[8px] bg-[#fafaf7] py-6 flex items-center justify-center cursor-pointer hover:bg-[#f0eeea]">
              <span className="text-[12px] text-[#9a9a9a]">Drop CSV of tickers</span>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-6 bg-[#f5f5f0]">
          <div className="mb-6">
            <h1 className="text-[22px] font-semibold text-[#1a1a1a]">Good morning, Alex</h1>
            <p className="text-[14px] text-[#6b6b6b] mt-1">Here's your portfolio risk summary for today, April 24, 2026.</p>
          </div>

          {/* Row 1 */}
          <div className="flex gap-4 mb-6">
            <MetricCard label="Monitored" value="24" />
            <MetricCard label="Critical" value="3" valueColor="text-[#991b1b]" />
            <MetricCard label="Alerts today" value="5" valueColor="text-[#d97706]" />
            <MetricCard label="Avg risk score" value="31%" />
          </div>

          {/* Row 2 */}
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-3">
              <h2 className="text-[14px] font-semibold text-[#1a1a1a]">Early warning alerts</h2>
              <span className="bg-[#eff6ff] text-[#2563eb] text-[11px] px-2 py-[2px] rounded-[6px]">5 new</span>
            </div>
            <div className="bg-white rounded-[12px] shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#e8e5e0] overflow-hidden">
              {ALERTS.map((alert, i) => (
                <div key={i} className="flex items-center justify-between px-4 py-[14px] border-b border-[#f0eeea] last:border-0">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: alert.color }}></div>
                    <span className="text-[13px] font-semibold text-[#1a1a1a] min-w-[60px]">{alert.ticker}</span>
                    <span className="text-[13px] text-[#6b6b6b]">{alert.desc}</span>
                  </div>
                  <span className="text-[12px] text-[#9a9a9a] shrink-0">{alert.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Row 3 */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-[14px] font-semibold text-[#1a1a1a]">All companies — ranked by risk</h2>
              <button className="border border-[#d0cdc7] bg-transparent text-[#6b6b6b] rounded-[6px] px-4 py-[10px] text-[12px] hover:bg-white transition-colors">
                Export PDF
              </button>
            </div>
            <div className="bg-white rounded-[12px] shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#e8e5e0] overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#fafaf7] border-b border-[#e8e5e0]">
                    <th className="text-[12px] uppercase text-[#9a9a9a] font-normal px-4 py-3 w-[15%]">Ticker</th>
                    <th className="text-[12px] uppercase text-[#9a9a9a] font-normal px-4 py-3 w-[25%]">Company</th>
                    <th className="text-[12px] uppercase text-[#9a9a9a] font-normal px-4 py-3 w-[15%]">Risk score</th>
                    <th className="text-[12px] uppercase text-[#9a9a9a] font-normal px-4 py-3 w-[15%]">Tier</th>
                    <th className="text-[12px] uppercase text-[#9a9a9a] font-normal px-4 py-3 w-[10%]">Δ 90d</th>
                    <th className="text-[12px] uppercase text-[#9a9a9a] font-normal px-4 py-3 w-[20%]">Top signal</th>
                  </tr>
                </thead>
                <tbody>
                  {TABLE_DATA.map((row, i) => (
                    <tr key={i} className="border-b border-[#f0eeea] hover:bg-[#fafaf7] last:border-0 relative">
                      <td className="px-4 py-[14px] text-[13px] font-semibold text-[#1a1a1a]">
                        <Link href={`/company/${row.ticker}`} className="absolute inset-0 z-10" aria-label={`View ${row.ticker}`}></Link>
                        {row.ticker}
                      </td>
                      <td className="px-4 py-[14px] text-[13px] text-[#6b6b6b] relative z-0">{row.name}</td>
                      <td className="px-4 py-[14px] text-[13px] text-[#1a1a1a] font-medium relative z-0">{row.score}</td>
                      <td className="px-4 py-[14px] relative z-0"><RiskBadge tier={row.tier as any} /></td>
                      <td className={`px-4 py-[14px] text-[13px] relative z-0 ${row.deltaUp ? 'text-[#dc2626]' : 'text-[#16a34a]'}`}>{row.delta}</td>
                      <td className="px-4 py-[14px] text-[12px] text-[#9a9a9a] relative z-0">{row.signal}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Row 4 */}
          <div>
            <h2 className="text-[14px] font-semibold text-[#1a1a1a] mb-3">Sector exposure</h2>
            <div className="flex gap-3">
              <div className="flex-1 bg-[#fef2f2] p-[14px] rounded-[8px] flex flex-col justify-between">
                <span className="text-[13px] font-medium text-[#991b1b]">Technology</span>
                <span className="text-[12px] text-[#dc2626] mt-1">Avg 52%</span>
              </div>
              <div className="flex-1 bg-[#fffbeb] p-[14px] rounded-[8px] flex flex-col justify-between">
                <span className="text-[13px] font-medium text-[#d97706]">Telecom</span>
                <span className="text-[12px] text-[#d97706] mt-1">Avg 32%</span>
              </div>
              <div className="flex-1 bg-[#f0fdf4] p-[14px] rounded-[8px] flex flex-col justify-between">
                <span className="text-[13px] font-medium text-[#16a34a]">Healthcare</span>
                <span className="text-[12px] text-[#16a34a] mt-1">Avg 11%</span>
              </div>
              <div className="flex-1 bg-[#f0fdf4] p-[14px] rounded-[8px] flex flex-col justify-between">
                <span className="text-[13px] font-medium text-[#16a34a]">Industrial</span>
                <span className="text-[12px] text-[#16a34a] mt-1">Avg 8%</span>
              </div>
            </div>
          </div>

        </main>
      </div>
    </div>
  );
}
