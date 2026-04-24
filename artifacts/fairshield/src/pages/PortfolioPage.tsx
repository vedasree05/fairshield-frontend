import React, { useState } from "react";
import { Link, useLocation } from "wouter";
import { TopNav } from "@/components/TopNav";
import { Sidebar } from "@/components/Sidebar";
import { MetricCard } from "@/components/MetricCard";
import { RiskBadge } from "@/components/RiskBadge";
import { COMPANIES, TABLE_DATA } from "@/data/companies";

export default function PortfolioPage() {
  return (
    <>
      <title>FairShield — Dashboard</title>
      <div className="flex flex-col min-h-screen bg-[#f5f5f0]">
        <TopNav />
        <div className="flex flex-1 overflow-hidden">
          <Sidebar />
          <main className="flex-1 overflow-y-auto p-6 bg-[#f5f5f0]">
            <div className="mb-6">
              <h1 className="text-[22px] font-semibold text-[#1a1a1a]">Good morning, Alex</h1>
              <p className="text-[14px] text-[#6b6b6b] mt-1">
                Here's your portfolio risk summary for today, April 24, 2026.
              </p>
            </div>

            {/* Summary metric cards */}
            <div className="flex gap-4 mb-6">
              <MetricCard label="Monitored" value="24" accentColor="neutral" />
              <MetricCard label="Critical" value="3" valueColor="text-[#dc2626]" accentColor="negative" />
              <MetricCard label="Alerts today" value="5" valueColor="text-[#d97706]" accentColor="neutral" />
              <MetricCard label="Avg risk score" value="31%" accentColor="neutral" />
            </div>

            {/* Company ranking table */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-[14px] font-semibold text-[#1a1a1a]">
                  All companies — ranked by risk
                </h2>
                <button className="border border-[#d0cdc7] bg-transparent text-[#6b6b6b] rounded-[6px] px-4 py-[8px] text-[12px] hover:bg-white transition-colors">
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
                      <TableRow key={i} row={row} />
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Sector exposure */}
            <div>
              <h2 className="text-[14px] font-semibold text-[#1a1a1a] mb-3">Sector exposure</h2>
              <div className="flex gap-3">
                <div className="flex-1 bg-[#fef2f2] p-[14px] rounded-[8px]">
                  <div className="text-[13px] font-medium text-[#991b1b]">Technology</div>
                  <div className="text-[12px] text-[#dc2626] mt-1">Avg 52%</div>
                </div>
                <div className="flex-1 bg-[#fffbeb] p-[14px] rounded-[8px]">
                  <div className="text-[13px] font-medium text-[#d97706]">Telecom</div>
                  <div className="text-[12px] text-[#d97706] mt-1">Avg 32%</div>
                </div>
                <div className="flex-1 bg-[#f0fdf4] p-[14px] rounded-[8px]">
                  <div className="text-[13px] font-medium text-[#16a34a]">Healthcare</div>
                  <div className="text-[12px] text-[#16a34a] mt-1">Avg 11%</div>
                </div>
                <div className="flex-1 bg-[#f0fdf4] p-[14px] rounded-[8px]">
                  <div className="text-[13px] font-medium text-[#16a34a]">Industrial</div>
                  <div className="text-[12px] text-[#16a34a] mt-1">Avg 8%</div>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </>
  );
}

function TableRow({ row }: { row: (typeof TABLE_DATA)[number] }) {
  const [hovered, setHovered] = useState(false);
  const [, navigate] = useLocation();

  return (
    <tr
      className="border-b border-[#f0eeea] last:border-0 cursor-pointer"
      style={{
        backgroundColor: hovered ? "#fafaf7" : "white",
        borderLeft: hovered ? "3px solid #2563eb" : "3px solid transparent",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => navigate(`/risk/${row.ticker}`)}
    >
      <td className="px-4 py-[14px] text-[13px] font-semibold text-[#1a1a1a]">{row.ticker}</td>
      <td className="px-4 py-[14px] text-[13px] text-[#6b6b6b]">{row.name}</td>
      <td className="px-4 py-[14px] text-[13px] text-[#1a1a1a] font-medium">{row.score}</td>
      <td className="px-4 py-[14px]"><RiskBadge tier={row.tier} /></td>
      <td className={`px-4 py-[14px] text-[13px] ${row.deltaUp ? "text-[#dc2626]" : "text-[#16a34a]"}`}>{row.delta}</td>
      <td className="px-4 py-[14px] text-[12px] text-[#9a9a9a]">{row.signal}</td>
    </tr>
  );
}
