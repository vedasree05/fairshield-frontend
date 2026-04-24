import React from "react";

type RiskTier = "Safe" | "Watch" | "Distressed" | "Critical";

interface RiskBadgeProps {
  tier: RiskTier;
}

export function RiskBadge({ tier }: RiskBadgeProps) {
  let colors = "";
  switch (tier) {
    case "Safe":
      colors = "bg-[#f0fdf4] text-[#16a34a]";
      break;
    case "Watch":
      colors = "bg-[#fffbeb] text-[#d97706]";
      break;
    case "Distressed":
      colors = "bg-[#fef2f2] text-[#dc2626]";
      break;
    case "Critical":
      colors = "bg-[#fef2f2] text-[#991b1b]";
      break;
  }

  return (
    <span className={`inline-flex items-center justify-center px-2 py-[2px] rounded-[6px] text-[11px] font-medium ${colors}`}>
      {tier}
    </span>
  );
}
