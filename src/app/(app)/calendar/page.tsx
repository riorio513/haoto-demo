"use client";

import { useMemo, useState } from "react";
import { useDemo } from "@/lib/demoStore";
import type { CareType } from "@/lib/types";

const DOW = ["日", "月", "火", "水", "木", "金", "土"];
const CARE_COLOR: Record<CareType, string> = {
  water: "var(--main)",
  liquid: "var(--fert-liquid)",
  solid: "var(--badge)",
};

function pad(n: number) {
  return String(n).padStart(2, "0");
}

export default function CalendarPage() {
  const [date, setDate] = useState(new Date());
  const { careLogs, plants } = useDemo();

  const year = date.getFullYear();
  const month = date.getMonth();

  const byDate = useMemo(() => {
    const nameMap = new Map(plants.map((p) => [p.id, p.name]));
    const map: Record<string, { type: CareType; plantName: string }[]> = {};
    for (const l of careLogs) {
      const d = new Date(l.logged_at);
      const key = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
      if (!map[key]) map[key] = [];
      map[key].push({ type: l.type, plantName: nameMap.get(l.plant_id) ?? "" });
    }
    return map;
  }, [careLogs, plants]);

  const first = new Date(year, month, 1);
  const startDow = first.getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells: React.ReactNode[] = [];
  for (let i = 0; i < startDow; i++) {
    cells.push(<div key={`empty-${i}`} className="calendar-cell empty" />);
  }
  for (let d = 1; d <= daysInMonth; d++) {
    const key = `${year}-${pad(month + 1)}-${pad(d)}`;
    const entries = byDate[key] || [];
    cells.push(
      <div key={key} className="calendar-cell">
        <div className="date-num">{d}</div>
        <div className="calendar-dots">
          {entries.map((e, i) => (
            <span
              key={i}
              style={{ background: CARE_COLOR[e.type] }}
              title={`${e.plantName}: ${e.type}`}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="calendar-head">
        <button
          className="btn secondary"
          onClick={() => setDate(new Date(year, month - 1, 1))}
        >
          ◀ 前月
        </button>
        <h2 style={{ fontSize: 18, margin: 0 }}>
          {year}年 {month + 1}月
        </h2>
        <button
          className="btn secondary"
          onClick={() => setDate(new Date(year, month + 1, 1))}
        >
          次月 ▶
        </button>
      </div>

      <div className="calendar-grid">
        {DOW.map((w) => (
          <div key={w} className="calendar-dow">
            {w}
          </div>
        ))}
        {cells}
      </div>
      <div className="legend">
        <span>
          <span className="sw" style={{ background: "var(--main)" }} />
          水やり
        </span>
        <span>
          <span className="sw" style={{ background: "var(--fert-liquid)" }} />
          液肥
        </span>
        <span>
          <span className="sw" style={{ background: "var(--badge)" }} />
          置肥
        </span>
      </div>
    </div>
  );
}
