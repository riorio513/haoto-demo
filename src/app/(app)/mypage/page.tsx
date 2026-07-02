"use client";

import { useState } from "react";
import { PREFECTURES } from "@/lib/prefectures";
import { useDemo } from "@/lib/demoStore";
import type { CareLevel, SunDirection } from "@/lib/types";

const SUN_DIRECTIONS: SunDirection[] = ["南", "東", "西", "北", "不明"];
const LEVELS: CareLevel[] = ["初心者", "初級", "中級", "上級", "プロ"];

export default function MypagePage() {
  const { profile, updateProfile } = useDemo();
  const [status, setStatus] = useState<"idle" | "ok">("idle");

  const cities =
    PREFECTURES.find((p) => p.name === profile.prefecture)?.cities ?? [];

  function handleSave() {
    setStatus("ok");
  }

  return (
    <div>
      <h2>マイページ</h2>

      <div className="card">
        <h2>お住まい</h2>
        <label htmlFor="pref">都道府県</label>
        <select
          id="pref"
          value={profile.prefecture ?? ""}
          onChange={(e) =>
            updateProfile({ prefecture: e.target.value, city: "" })
          }
        >
          <option value="">選択してください</option>
          {PREFECTURES.map((p) => (
            <option key={p.name} value={p.name}>
              {p.name}
            </option>
          ))}
        </select>

        <label htmlFor="city">市区町村</label>
        <select
          id="city"
          value={profile.city ?? ""}
          disabled={!profile.prefecture}
          onChange={(e) => updateProfile({ city: e.target.value })}
        >
          <option value="">選択してください</option>
          {cities.map((c) => (
            <option key={c.name} value={c.name}>
              {c.name}
            </option>
          ))}
        </select>
        <p className="hint">
          製品版では天気情報の取得に使いますが、体験版では天気情報は表示されません。
        </p>
      </div>

      <div className="card">
        <h2>ベランダの日当たり</h2>
        <p className="hint">最も天気が良い、朝から正午にかけての日当たりの方角</p>
        <div className="segmented">
          {SUN_DIRECTIONS.map((d) => (
            <button
              key={d}
              type="button"
              className={profile.sun_direction === d ? "active" : ""}
              onClick={() => updateProfile({ sun_direction: d })}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      <div className="card">
        <h2>植物育成レベル</h2>
        <div className="segmented">
          {LEVELS.map((l) => (
            <button
              key={l}
              type="button"
              className={profile.level === l ? "active" : ""}
              onClick={() => updateProfile({ level: l })}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      <div className="btn-row">
        <button className="btn" onClick={handleSave}>
          保存する
        </button>
      </div>
      {status === "ok" && <p className="status-msg ok">保存しました。</p>}
    </div>
  );
}
