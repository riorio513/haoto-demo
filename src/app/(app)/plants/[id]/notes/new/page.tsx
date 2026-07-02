"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useDemo } from "@/lib/demoStore";

export default function NewPlantNotePage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const plantId = params.id;
  const { addNote } = useDemo();

  const [text, setText] = useState("");
  const [error, setError] = useState("");

  function handleSave() {
    if (!text.trim()) {
      setError("記録の内容を入力してください。");
      return;
    }
    addNote(plantId, text);
    router.push(`/plants/${plantId}`);
  }

  return (
    <div className="card">
      <h2>記録をつける</h2>
      <p className="hint">
        自由に記録を残せます。同じ日の記録は自動的にまとめられ、記録した時刻ごとに表示されます。
      </p>
      <label htmlFor="note-text">内容</label>
      <textarea
        id="note-text"
        rows={6}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="例）新芽が出てきた / 葉先が少し茶色くなっている"
      />
      {error && <p className="status-msg err">{error}</p>}
      <div className="btn-row" style={{ marginTop: 16 }}>
        <button className="btn" onClick={handleSave}>
          保存する
        </button>
        <button
          type="button"
          className="btn secondary"
          onClick={() => router.back()}
        >
          キャンセル
        </button>
      </div>
    </div>
  );
}
