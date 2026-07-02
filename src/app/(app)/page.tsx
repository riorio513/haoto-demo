"use client";

import Link from "next/link";
import { PotIllustration } from "@/components/Illustrations";
import { useDemo } from "@/lib/demoStore";

export default function HomePage() {
  const { plants } = useDemo();

  const hour = new Date().getHours();
  const greeting =
    hour < 11 ? "おはようございます" : hour < 17 ? "こんにちは" : "こんばんは";

  return (
    <div>
      <div className="top-illustration">
        <PotIllustration size={150} />
      </div>
      <div className="greeting">
        {greeting}
        <span className="sub">今日も植物と静かに向き合いましょう</span>
      </div>

      <div className="card">
        <h2>お知らせ</h2>
        <p className="muted">今日確認が必要な植物はありません。</p>
      </div>

      <div className="shortcut-grid">
        <Link href="/plants" className="shortcut-card">
          植物一覧
          <div className="muted">{plants.length}件登録中</div>
        </Link>
        <Link href="/calendar" className="shortcut-card">
          カレンダー
        </Link>
        <Link href="/chat" className="shortcut-card">
          AI園芸管理人に相談
        </Link>
      </div>
    </div>
  );
}
