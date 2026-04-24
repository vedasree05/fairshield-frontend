import React, { useState } from "react";
import { Link, useLocation } from "wouter";
import { RiskBadge } from "@/components/RiskBadge";
import { COMPANIES, WATCHLIST_TICKERS } from "@/data/companies";

interface SidebarProps {
  activeTicker?: string;
}

export function Sidebar({ activeTicker }: SidebarProps = {}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [, navigate] = useLocation();

  const filteredWatchlist = WATCHLIST_TICKERS.filter((ticker) => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return ticker.toLowerCase().includes(q) || COMPANIES[ticker].name.toLowerCase().includes(q);
  });

  function handleSearchKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter" && searchQuery.trim()) {
      const q = searchQuery.trim().toUpperCase();
      if (COMPANIES[q]) {
        navigate(`/risk/${q}`);
      } else {
        const match = WATCHLIST_TICKERS.find((t) =>
          COMPANIES[t].name.toLowerCase().includes(searchQuery.toLowerCase())
        );
        if (match) navigate(`/risk/${match}`);
      }
    }
  }

  return (
    <aside className="w-[240px] bg-white border-r border-[#e8e5e0] shrink-0 overflow-y-auto px-4 py-6">
      <div className="mb-6">
        <label className="block text-[11px] uppercase tracking-[0.5px] text-[#9a9a9a] mb-2">
          Search
        </label>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyDown={handleSearchKeyDown}
          placeholder="Ticker or name..."
          className="w-full bg-white border border-[#e8e5e0] rounded-[8px] px-[10px] py-[8px] text-[13px] outline-none focus:border-[#2563eb]"
        />
      </div>

      <div className="mb-6">
        <label className="block text-[11px] uppercase tracking-[0.5px] text-[#9a9a9a] mb-2 mt-2">
          Watchlist
        </label>
        <div className="flex flex-col">
          {filteredWatchlist.map((ticker) => {
            const co = COMPANIES[ticker];
            const isActive = ticker === activeTicker;
            return (
              <Link
                key={ticker}
                href={`/risk/${ticker}`}
                className="flex items-center justify-between py-3 border-b border-[#f0eeea] cursor-pointer transition-colors"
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
                  <span className="text-[13px] font-semibold text-[#1a1a1a]">{ticker}</span>
                  <span className="text-[12px] text-[#6b6b6b]">{co.name}</span>
                </div>
                <RiskBadge tier={co.tier} />
              </Link>
            );
          })}
          {filteredWatchlist.length === 0 && (
            <div className="text-[12px] text-[#9a9a9a] py-3">No results for "{searchQuery}"</div>
          )}
        </div>
      </div>

      <div className="mt-6">
        <label className="block text-[11px] uppercase tracking-[0.5px] text-[#9a9a9a] mb-2">
          Bulk Upload
        </label>
        <Link
          href="/upload"
          className="border border-dashed border-[#d0cdc7] rounded-[8px] bg-[#fafaf7] py-6 flex items-center justify-center hover:bg-[#f0eeea] transition-colors"
        >
          <span className="text-[12px] text-[#9a9a9a]">Drop CSV of tickers</span>
        </Link>
      </div>
    </aside>
  );
}
