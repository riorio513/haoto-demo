"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useDemo } from "@/lib/demoStore";
import type { CareType } from "@/lib/types";

const CARE_LABELS: Record<CareType, string> = {
  water: "水やり",
  liquid: "液肥",
  solid: "置肥",
};

function fmtDate(d: string) {
  return new Date(d).toLocaleDateString("ja-JP", {
    month: "long",
    day: "numeric",
  });
}

export default function PlantDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const plantId = params.id;
  const { plants, careLogs, addCareLog, deletePlant } = useDemo();

  const plant = plants.find((p) => p.id === plantId);
  const logs = careLogs
    .filter((l) => l.plant_id === plantId)
    .sort((a, b) => (a.logged_at < b.logged_at ? 1 : -1))
    .slice(0, 20);

  function handleDelete() {
    if (!confirm(`「${plant?.name}」を削除しますか？この操作は取り消せません。`))
      return;
    deletePlant(plantId);
    router.push("/plants");
  }

  if (!plant) {
    return <p className="muted">植物が見つかりませんでした。</p>;
  }

  return (
    <div>
      <div className="calendar-head">
        <h2 style={{ margin: 0 }}>{plant.name}</h2>
        <div className="btn-row">
          <Link href={`/plants/${plantId}/edit`} className="btn secondary">
            編集
          </Link>
          <button className="btn danger" onClick={handleDelete}>
            削除
          </button>
        </div>
      </div>

      {plant.photo_urls?.length > 0 && (
        <div className="photo-strip" style={{ marginBottom: 12 }}>
          {plant.photo_urls.map((url) => (
            <img key={url} src={url} alt={plant.name} />
          ))}
        </div>
      )}

      <div className="card">
        <h2>基本情報</h2>
        <table className="info-table">
          <tbody>
            <tr>
              <td>鉢</td>
              <td>{plant.pot_raw_text || "未登録"}</td>
            </tr>
            <tr>
              <td>土</td>
              <td>{plant.soil_raw_text || "未登録"}</td>
            </tr>
            <tr>
              <td>置く場所</td>
              <td>{plant.sun_exposure || "未設定"}</td>
            </tr>
            <tr>
              <td>メモ</td>
              <td>{plant.notes || "なし"}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="card">
        <h2>お世話記録</h2>
        <div className="btn-row">
          {(Object.keys(CARE_LABELS) as CareType[]).map((type) => (
            <button
              key={type}
              className="btn"
              onClick={() => addCareLog(plantId, type)}
            >
              {CARE_LABELS[type]}しました
            </button>
          ))}
        </div>
        <div style={{ marginTop: 14 }}>
          {logs.length === 0 ? (
            <p className="muted">まだ記録がありません。</p>
          ) : (
            logs.map((log) => (
              <div key={log.id} className="log-row">
                <span className={`tag ${log.type}`}>
                  {CARE_LABELS[log.type]}
                </span>
                <span>{fmtDate(log.logged_at)}</span>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="card">
        <h2>記録</h2>
        <div className="btn-row">
          <Link href={`/plants/${plantId}/notes/new`} className="btn">
            記録をつける
          </Link>
          <Link href={`/plants/${plantId}/notes`} className="btn secondary">
            過去の記録を見る
          </Link>
        </div>
      </div>

      <div className="card">
        <h2>AI診断</h2>
        <p className="hint">
          写真をアップロードすると、生育状況や病害虫の兆候をAI園芸管理人が診断します。
        </p>
        <input type="file" accept="image/*" disabled />
        <label htmlFor="diag-notes">気になる点（任意）</label>
        <input
          id="diag-notes"
          type="text"
          disabled
          placeholder="例）葉先が茶色くなってきた"
        />
        <div className="btn-row" style={{ marginTop: 10 }}>
          <button className="btn" disabled>
            診断する
          </button>
        </div>
        <p className="status-msg err">体験版ではご利用いただけません。</p>
      </div>
    </div>
  );
}
