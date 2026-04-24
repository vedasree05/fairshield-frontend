import React from "react";

interface MetricCardProps {
  label: string;
  value: string;
  valueColor?: string;
  accentColor?: "neutral" | "negative" | "positive";
}

export function MetricCard({
  label,
  value,
  valueColor = "text-[#1a1a1a]",
  accentColor = "neutral",
}: MetricCardProps) {
  const borderColor =
    accentColor === "negative"
      ? "border-l-[#dc2626]"
      : accentColor === "positive"
      ? "border-l-[#16a34a]"
      : "border-l-[#d0cdc7]";

  return (
    <div
      className={`bg-white p-4 rounded-[12px] border border-[#e8e5e0] border-l-[3px] ${borderColor} shadow-[0_1px_3px_rgba(0,0,0,0.08)] flex-1 min-w-0`}
    >
      <div className="text-[12px] text-[#9a9a9a] mb-2">{label}</div>
      <div className={`text-[22px] font-medium ${valueColor}`}>{value}</div>
    </div>
  );
}
