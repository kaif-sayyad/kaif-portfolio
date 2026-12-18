"use client";

import React from "react";
import { Printer } from "lucide-react";

export default function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 bg-accent px-4 py-2 font-mono text-xs font-medium text-bg-main uppercase transition-opacity hover:opacity-90"
    >
      <Printer className="h-4 w-4" />
      <span>Print / Save PDF</span>
    </button>
  );
}
