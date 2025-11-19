
"use client";
import { useState } from "react";

export default function PlayPage() {
  const [loading, setLoading] = useState(true);

  return (
    <div style={{ width: "100%", height: "100vh" }}>
      {loading && (
        <div className="text-center pt-20 text-xl animate-pulse">
          Loading game...
        </div>
      )}

      <iframe
        src="/game/index.html"
        style={{ width: "100%", height: "100%", border: "none" }}
        onLoad={() => setLoading(false)}
        allowFullScreen
      />
    </div>
  );
}
