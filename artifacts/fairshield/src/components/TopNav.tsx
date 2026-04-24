import React from "react";
import { Link, useLocation } from "wouter";

interface TopNavProps {
  activeTicker?: string;
}

export function TopNav({ activeTicker: _activeTicker }: TopNavProps = {}) {
  const [location] = useLocation();

  const linkStyle = (path: string) => ({
    color: location === path || (path !== "/" && location.startsWith(path)) ? "#2563eb" : "#6b6b6b",
    textDecoration: location === path || (path !== "/" && location.startsWith(path)) ? "underline" : "none",
    textUnderlineOffset: "4px",
  });

  return (
    <nav className="bg-white border-b border-[#e8e5e0] h-[60px] px-6 flex items-center justify-between shrink-0">
      <div className="text-[16px] font-semibold text-[#1a1a1a]">FairShield</div>
      <div className="flex items-center gap-6">
        <Link href="/" className="text-[13px] hover:text-[#2563eb] transition-colors" style={linkStyle("/")}>
          Portfolio
        </Link>
        <Link href="/upload" className="text-[13px] hover:text-[#2563eb] transition-colors" style={linkStyle("/upload")}>
          Upload Report
        </Link>
        <span className="text-[13px] text-[#6b6b6b] cursor-pointer hover:text-[#1a1a1a]">
          Export
        </span>
      </div>
    </nav>
  );
}
