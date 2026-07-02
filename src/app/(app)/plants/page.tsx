"use client";

import Link from "next/link";
import { useDemo } from "@/lib/demoStore";

export default function PlantsPage() {
  const { plants } = useDemo();

  return (
    <div>
      <div className="calendar-head">
        <h2 style={{ margin: 0 }}>植物一覧</h2>
        <Link href="/plants/new" className="btn">
          + 新規登録
        </Link>
      </div>

      {plants.length === 0 ? (
        <div className="empty-state card">
          まだ植物が登録されていません。
          <br />
          「+ 新規登録」から最初の1株を登録してみましょう。
        </div>
      ) : (
        <div className="plant-grid">
          {plants.map((p) => (
            <Link key={p.id} href={`/plants/${p.id}`} className="plant-card">
              {p.photo_urls?.[0] ? (
                <img src={p.photo_urls[0]} alt={p.name} className="plant-thumb" />
              ) : (
                <div className="plant-thumb-placeholder">🌱</div>
              )}
              <div className="plant-card-body">
                <div className="plant-card-name">{p.name}</div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
