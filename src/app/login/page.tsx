"use client";

import { useRouter } from "next/navigation";
import { BrandMark } from "@/components/Illustrations";
import DemoBanner from "@/components/DemoBanner";
import { useDemo } from "@/lib/demoStore";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useDemo();

  function handleLogin() {
    login();
    router.push("/");
  }

  return (
    <div className="login-wrap">
      <div className="login-card">
        <div className="brand-mark" style={{ margin: "0 auto 10px" }}>
          <BrandMark size={56} />
        </div>
        <h1>葉音</h1>
        <p className="tagline">-haoto- 植物と、静かに向き合う時間を（体験版）</p>

        <button
          type="button"
          className="btn"
          style={{ width: "100%", marginTop: 16 }}
          onClick={handleLogin}
        >
          ログイン
        </button>

        <div style={{ marginTop: 16 }}>
          <DemoBanner />
        </div>
      </div>
    </div>
  );
}
