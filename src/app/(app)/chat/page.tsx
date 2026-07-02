"use client";

export default function ChatPage() {
  return (
    <div>
      <h2>AI園芸管理人</h2>
      <p className="hint">
        病気の診断だけでなく、水やりや置き場所の相談、ちょっとした雑談まで気軽に話しかけてください。
      </p>

      <div className="chat-thread">
        <p className="muted">まずは何か話しかけてみましょう。</p>
      </div>

      <form className="chat-input-row" onSubmit={(e) => e.preventDefault()}>
        <input
          type="text"
          disabled
          placeholder="例）葉が黄色くなってきたけど大丈夫？"
        />
        <button type="submit" className="btn" disabled>
          送信
        </button>
      </form>
      <p className="status-msg err">体験版ではご利用いただけません。</p>
    </div>
  );
}
