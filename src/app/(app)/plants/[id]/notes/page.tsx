"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useDemo } from "@/lib/demoStore";

function fmtDate(d: string) {
  return new Date(d).toLocaleDateString("ja-JP", {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "short",
  });
}

export default function PlantNotesPage() {
  const params = useParams<{ id: string }>();
  const plantId = params.id;
  const { plants, notes } = useDemo();

  const plant = plants.find((p) => p.id === plantId);
  const plantNotes = notes
    .filter((n) => n.plant_id === plantId)
    .sort((a, b) => (a.note_date < b.note_date ? 1 : -1));

  return (
    <div>
      <div className="calendar-head">
        <h2 style={{ margin: 0 }}>
          {plant ? `${plant.name}の記録` : "記録"}
        </h2>
        <Link href={`/plants/${plantId}`} className="btn secondary">
          植物詳細へ戻る
        </Link>
      </div>

      {plantNotes.length === 0 ? (
        <p className="muted">まだ記録がありません。</p>
      ) : (
        plantNotes.map((note) => (
          <div key={note.id} className="card">
            <div className="muted" style={{ marginBottom: 6 }}>
              {fmtDate(note.note_date)}
            </div>
            <div style={{ whiteSpace: "pre-wrap" }}>{note.content}</div>
          </div>
        ))
      )}
    </div>
  );
}
