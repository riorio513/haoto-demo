"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useDemo } from "@/lib/demoStore";
import type { Plant, SunExposure } from "@/lib/types";

const SUN_EXPOSURES: SunExposure[] = ["日向", "半日陰", "日陰", "生育ライト下"];

export default function PlantForm({ existing }: { existing?: Plant }) {
  const router = useRouter();
  const { addPlant, updatePlant } = useDemo();
  const [name, setName] = useState(existing?.name ?? "");
  const [potText, setPotText] = useState(existing?.pot_raw_text ?? "");
  const [soilText, setSoilText] = useState(existing?.soil_raw_text ?? "");
  const [sunExposure, setSunExposure] = useState<SunExposure | null>(
    existing?.sun_exposure ?? null
  );
  const [notes, setNotes] = useState(existing?.notes ?? "");
  const [photoUrls, setPhotoUrls] = useState<string[]>(
    existing?.photo_urls ?? []
  );
  const [error, setError] = useState("");

  function handleFiles(files: FileList | null) {
    if (!files) return;
    const urls = Array.from(files).map((f) => URL.createObjectURL(f));
    setPhotoUrls((prev) => [...prev, ...urls]);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) {
      setError("植物の名前を入力してください。");
      return;
    }

    const payload = {
      name: name.trim(),
      photo_urls: photoUrls,
      pot_raw_text: potText || null,
      soil_raw_text: soilText || null,
      sun_exposure: sunExposure,
      notes: notes || null,
    };

    if (existing) {
      updatePlant(existing.id, payload);
      router.push(`/plants/${existing.id}`);
    } else {
      const inserted = addPlant(payload);
      router.push(`/plants/${inserted.id}`);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card">
      <label htmlFor="name">植物の名前</label>
      <input
        id="name"
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="例）モンステラ"
        required
      />

      <label htmlFor="photos">写真</label>
      <input
        id="photos"
        type="file"
        accept="image/*"
        multiple
        onChange={(e) => handleFiles(e.target.files)}
      />
      {photoUrls.length > 0 && (
        <div className="photo-strip" style={{ marginTop: 10 }}>
          {photoUrls.map((url) => (
            <div key={url} style={{ position: "relative" }}>
              <img src={url} alt="" />
              <button
                type="button"
                className="btn danger"
                style={{
                  position: "absolute",
                  top: 4,
                  right: 4,
                  padding: "2px 8px",
                  fontSize: 11,
                }}
                onClick={() =>
                  setPhotoUrls((prev) => prev.filter((u) => u !== url))
                }
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}

      <label htmlFor="pot">鉢（商品名や大きさなど、わかる範囲で自由に）</label>
      <input
        id="pot"
        type="text"
        value={potText}
        onChange={(e) => setPotText(e.target.value)}
        placeholder="例）スリット鉢 5号 / 直径15cmのテラコッタ鉢"
      />

      <label htmlFor="soil">土（商品名や配合など、わかる範囲で自由に）</label>
      <input
        id="soil"
        type="text"
        value={soilText}
        onChange={(e) => setSoilText(e.target.value)}
        placeholder="例）観葉植物の土（〇〇社） / 赤玉土7:腐葉土3"
      />
      <p className="hint">
        製品版ではAIが内容を解釈して水やりの判断に役立てますが、体験版ではAI解釈は行われません。
      </p>

      <label htmlFor="sun-exposure">置く場所</label>
      <div className="segmented" id="sun-exposure">
        {SUN_EXPOSURES.map((s) => (
          <button
            key={s}
            type="button"
            className={sunExposure === s ? "active" : ""}
            onClick={() => setSunExposure(s)}
          >
            {s}
          </button>
        ))}
      </div>

      <label htmlFor="notes">メモ</label>
      <textarea
        id="notes"
        rows={3}
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="置き場所や気になることなど"
      />

      {error && <p className="status-msg err">{error}</p>}

      <div className="btn-row" style={{ marginTop: 16 }}>
        <button type="submit" className="btn">
          {existing ? "更新する" : "登録する"}
        </button>
        <button
          type="button"
          className="btn secondary"
          onClick={() => router.back()}
        >
          キャンセル
        </button>
      </div>
    </form>
  );
}
