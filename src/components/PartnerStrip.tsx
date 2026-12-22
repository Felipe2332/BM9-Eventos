"use client";

import { useId, useState, type ReactNode } from "react";

export function PartnerStrip({ children }: { children: ReactNode }) {
  const [paused, setPaused] = useState(false);
  const stripId = useId();

  return (
    <div className="partner-control" data-paused={paused}>
      <button type="button" className="partner-toggle" aria-controls={stripId}
        onClick={() => setPaused((value) => !value)}>
        <span aria-hidden="true">{paused ? "▶" : "Ⅱ"}</span>
        {paused ? "Retomar faixa" : "Pausar faixa"}
      </button>
      <div className="partner-window" id={stripId}>
        <div className="partner-track">{children}</div>
      </div>
    </div>
  );
}
