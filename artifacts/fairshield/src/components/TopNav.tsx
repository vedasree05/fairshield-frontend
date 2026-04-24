import React from "react";
import { Link } from "wouter";

interface TopNavProps {
  activeTicker?: string;
}

export function TopNav({ activeTicker: _activeTicker }: TopNavProps = {}) {
  return (
    <nav className="bg-white border-b border-[#e8e5e0] h-[60px] px-6 flex items-center justify-between shrink-0">
      <div className="text-[16px] font-semibold text-[#1a1a1a]">FairShield</div>
      <div className="flex items-center gap-6">
        <Link href="/" className="text-[13px] text-[#2563eb] underline underline-offset-4">
          Portfolio
        </Link>
        <span className="text-[13px] text-[#6b6b6b] cursor-pointer hover:text-[#1a1a1a]">
          Upload Report
        </span>
        <span className="text-[13px] text-[#6b6b6b] cursor-pointer hover:text-[#1a1a1a]">
          Export
        </span>
      </div>
    </nav>
  );
}
