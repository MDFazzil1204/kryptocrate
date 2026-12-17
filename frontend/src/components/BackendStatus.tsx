
import { useEffect, useState } from "react";

type ConnectionStatus = "checking" | "connected" | "offline";

export default function BackendStatus() {
  const [status, setStatus] =
    useState<ConnectionStatus>("checking");

  useEffect(() => {
    let active = true;

    const API_URL =
      import.meta.env.VITE_API_BASE_URL || "http://localhost:8002";

    fetch(`${API_URL}/api/health`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Backend connection failed");
        }
        return response.json();
      })
      .then((data: { status: string }) => {
        if (active) {
          setStatus(
            data.status === "healthy" ? "connected" : "offline"
          );
        }
      })
      .catch(() => {
        if (active) {
          setStatus("offline");
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const color =
    status === "connected"
      ? "#16a34a"
      : status === "offline"
      ? "#dc2626"
      : "#64748b";

  return (
    <span
      style={{
        color,
        fontWeight: "bold",
        fontSize: "14px",
      }}
    >
      Backend: {status}
    </span>
  );
}
