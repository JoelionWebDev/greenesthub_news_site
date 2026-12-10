"use client";

import { useEffect } from "react";
import { NIGERIAN_STATES } from "@/lib/marketplace/states";

const STORAGE_KEY = "greennest-market-state";

/**
 * "Produce near you" picker. Controlled by the marketplace list: choosing
 * a state filters the list in the browser (that state's produce first)
 * and remembers the choice in localStorage so it is pre-filled next
 * time. Choosing "All states" clears it. The parent keeps the URL in
 * step (?state=) without a navigation, so the filtered view stays
 * shareable.
 */
export default function StatePicker({
  value,
  onChange,
}: {
  value: string;
  onChange: (next: string) => void;
}) {
  // Pre-fill from the last visit when neither the parent nor the URL
  // already has a state — the URL wins over the saved choice.
  useEffect(() => {
    if (value) return;
    const urlState = new URLSearchParams(window.location.search).get("state") ?? "";
    if (urlState) return;
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && NIGERIAN_STATES.includes(saved)) onChange(saved);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleChange(next: string) {
    if (next) {
      localStorage.setItem(STORAGE_KEY, next);
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
    onChange(next);
  }

  return (
    <label className="state-picker">
      <span>📍 Produce near you — your state</span>
      <select value={value} onChange={(e) => handleChange(e.target.value)} aria-label="Your state">
        <option value="">All states</option>
        {NIGERIAN_STATES.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>
    </label>
  );
}
