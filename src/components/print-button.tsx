"use client";

export function PrintButton() {
  return (
    <button
      type="button"
      className="btn cv-print"
      onClick={() => window.print()}
    >
      Print / Save PDF
    </button>
  );
}
