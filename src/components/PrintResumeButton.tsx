"use client";

import { Printer } from "lucide-react";

export function PrintResumeButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="studio-pill-secondary px-5 py-2.5 print:hidden"
    >
      <Printer className="h-4 w-4" aria-hidden="true" />
      <span>Print View</span>
    </button>
  );
}
