import React, { useRef, useState } from "react";
import { useLocation } from "wouter";
import { TopNav } from "@/components/TopNav";

const REQUIRED_COLUMNS = [
  "Ticker",
  "Date",
  "Total Assets",
  "Total Liabilities Net Minority Interest",
  "Common Stock Equity",
  "Total Debt",
  "Current Assets",
  "Current Liabilities",
  "Cash Cash Equivalents And Short Term Investments",
  "Retained Earnings",
  "Net PPE",
];

export default function UploadPage() {
  const [, navigate] = useLocation();
  const [file, setFile] = useState<File | null>(null);
  const [dragging, setDragging] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  function handleFile(f: File) {
    if (f.name.endsWith(".csv")) setFile(f);
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragging(false);
    const f = e.dataTransfer.files[0];
    if (f) handleFile(f);
  }

  function handleRunAnalysis() {
    if (!file || analyzing) return;
    setAnalyzing(true);
    setTimeout(() => navigate("/company/BMTM"), 3000);
  }

  function formatSize(bytes: number) {
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  return (
    <>
      <title>FairShield — Upload Report</title>
      <div className="flex flex-col min-h-screen bg-[#f5f5f0]">
        <TopNav />
        <main className="flex-1 flex flex-col items-center py-12 px-6">
          <div style={{ width: "100%", maxWidth: "640px" }}>

            {/* Page header */}
            <h1 className="text-[22px] font-semibold text-[#1a1a1a] mb-2">
              Upload 10-K filing
            </h1>
            <p className="text-[14px] text-[#9a9a9a] mb-8 leading-[1.6]">
              Upload a 10-K balance sheet CSV. The analysis will run automatically
              and add the company to your dashboard.
            </p>

            {/* Required columns card */}
            <div className="bg-white rounded-[12px] shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#e8e5e0] p-6 mb-5">
              <h2 className="text-[14px] font-semibold text-[#1a1a1a] mb-4">
                Required CSV columns
              </h2>
              <div className="flex flex-wrap gap-2">
                {REQUIRED_COLUMNS.map((col) => (
                  <span
                    key={col}
                    className="text-[12px] text-[#6b6b6b]"
                    style={{
                      background: "#f5f5f0",
                      border: "1px solid #e8e5e0",
                      borderRadius: "4px",
                      padding: "4px 10px",
                    }}
                  >
                    {col}
                  </span>
                ))}
              </div>
            </div>

            {/* Drop zone card */}
            <div className="bg-white rounded-[12px] shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#e8e5e0] p-6 mb-4">
              {/* Hidden file input */}
              <input
                ref={inputRef}
                type="file"
                accept=".csv"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) handleFile(f);
                  e.target.value = "";
                }}
              />

              {/* Drop area */}
              <div
                onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
                onDragLeave={() => setDragging(false)}
                onDrop={handleDrop}
                style={{
                  border: dragging ? "1px solid #2563eb" : "1px dashed #d0cdc7",
                  borderRadius: "12px",
                  backgroundColor: dragging ? "#f8faff" : "transparent",
                  height: "160px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "border-color 0.15s, background-color 0.15s",
                  marginBottom: "16px",
                }}
              >
                {file ? (
                  /* File selected state */
                  <div className="flex flex-col items-center gap-1 text-center">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="11" fill="#f0fdf4" stroke="#16a34a" strokeWidth="1.5" />
                      <path d="M7 12.5l3.5 3.5 6.5-7" stroke="#16a34a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span className="text-[14px] font-medium text-[#1a1a1a] mt-1">{file.name}</span>
                    <span className="text-[12px] text-[#9a9a9a]">{formatSize(file.size)}</span>
                    <button
                      onClick={() => setFile(null)}
                      className="text-[12px] text-[#dc2626] hover:underline mt-1"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  /* Empty state */
                  <div className="flex flex-col items-center gap-2 text-center px-4">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                      <path d="M12 16V8M12 8l-3.5 3.5M12 8l3.5 3.5" stroke="#9a9a9a" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M3 16.5A4.5 4.5 0 007.5 21h9A4.5 4.5 0 0021 16.5" stroke="#9a9a9a" strokeWidth="1.75" strokeLinecap="round" />
                    </svg>
                    <span className="text-[15px] font-medium text-[#6b6b6b]">
                      Drag &amp; drop your 10-K CSV here
                    </span>
                    <span className="text-[12px] text-[#9a9a9a]">CSV only — max 50MB</span>
                  </div>
                )}
              </div>

              {/* Browse / Run analysis button */}
              {file ? (
                <button
                  onClick={handleRunAnalysis}
                  disabled={analyzing}
                  className="w-full flex items-center justify-center gap-2 text-[13px] font-medium text-white rounded-[6px] transition-colors"
                  style={{
                    height: "44px",
                    backgroundColor: analyzing ? "#9ca3af" : "#2563eb",
                    cursor: analyzing ? "not-allowed" : "pointer",
                  }}
                >
                  {analyzing ? (
                    <>
                      <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <circle cx="12" cy="12" r="10" stroke="rgba(255,255,255,0.3)" strokeWidth="3" />
                        <path d="M12 2a10 10 0 0110 10" stroke="white" strokeWidth="3" strokeLinecap="round" />
                      </svg>
                      Analyzing…
                    </>
                  ) : (
                    "Run analysis"
                  )}
                </button>
              ) : (
                <button
                  onClick={() => inputRef.current?.click()}
                  className="w-full text-[13px] font-medium text-white rounded-[6px] hover:bg-[#1d4ed8] transition-colors"
                  style={{ height: "44px", backgroundColor: "#2563eb" }}
                >
                  Or browse files
                </button>
              )}
            </div>

          </div>
        </main>
      </div>
    </>
  );
}
