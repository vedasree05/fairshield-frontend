import React from "react";
import { Link, useLocation } from "wouter";

export function TopNav() {
  const [location] = useLocation();

  const isActive = (path: string) =>
    path === "/" ? location === "/" : location.startsWith(path);

  const linkCls = (path: string) =>
    isActive(path)
      ? "text-[13px] text-[#2563eb] underline underline-offset-4 font-medium"
      : "text-[13px] text-[#6b6b6b] hover:text-[#1a1a1a] transition-colors";

  return (
    <nav className="bg-white border-b border-[#e8e5e0] h-[60px] px-6 flex items-center justify-between shrink-0">
      <Link href="/" className="text-[16px] font-semibold text-[#1a1a1a] no-underline">
        FairShield
      </Link>
      <div className="flex items-center gap-6">
        <Link href="/" className={linkCls("/")}>Dashboard</Link>
        <Link href="/risk/BMTM" className={linkCls("/risk")}>Risk Analysis</Link>
        <Link href="/mda/BMTM" className={linkCls("/mda")}>MD&amp;A</Link>
        <Link href="/alerts" className={linkCls("/alerts")}>Alerts</Link>
        <Link href="/peers/BMTM" className={linkCls("/peers")}>Peers</Link>
        <Link href="/upload" className={linkCls("/upload")}>Upload Report</Link>
      </div>
    </nav>
  );
}
