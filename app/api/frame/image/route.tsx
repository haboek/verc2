import type { NextRequest } from "next/server"
import { ImageResponse } from "next/og"

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const address = searchParams.get("address") || ""
  const score = searchParams.get("score") || "0"
  const rank = searchParams.get("rank") || "Base Newcomer"
  const hasNFT = searchParams.get("hasNFT") === "true"

  const getRankColor = (rank: string) => {
    switch (rank) {
      case "Base Native":
        return "#1d4ed8"
      case "Base Builder":
        return "#3b82f6"
      case "Base Explorer":
        return "#60a5fa"
      default:
        return "#93c5fd"
    }
  }

  const getRankEmoji = (rank: string) => {
    switch (rank) {
      case "Base Native":
        return "🏆"
      case "Base Builder":
        return "🔨"
      case "Base Explorer":
        return "🧭"
      default:
        return "🌟"
    }
  }

  return new ImageResponse(
    <div
      style={{
        height: "100%",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#0f172a",
        backgroundImage: "linear-gradient(45deg, #0f172a 0%, #1e293b 100%)",
        color: "white",
        fontFamily: "system-ui",
      }}
    >
      {/* Base Logo */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          marginBottom: "20px",
        }}
      >
        <div
          style={{
            width: "40px",
            height: "40px",
            backgroundColor: "#1d4ed8",
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginRight: "12px",
          }}
        >
          <div
            style={{
              width: "24px",
              height: "24px",
              backgroundColor: "white",
              borderRadius: "50%",
            }}
          />
        </div>
        <span style={{ fontSize: "24px", fontWeight: "bold" }}>Base Chain Score</span>
      </div>

      {/* Score Circle */}
      <div
        style={{
          width: "200px",
          height: "200px",
          borderRadius: "50%",
          border: `8px solid ${getRankColor(rank)}`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: "30px",
          backgroundColor: "rgba(29, 78, 216, 0.1)",
        }}
      >
        <div style={{ fontSize: "48px", fontWeight: "bold", color: getRankColor(rank) }}>{score}</div>
        <div style={{ fontSize: "20px", color: "#94a3b8" }}>/ 100</div>
      </div>

      {/* Rank Badge */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          backgroundColor: getRankColor(rank),
          padding: "12px 24px",
          borderRadius: "25px",
          marginBottom: "20px",
        }}
      >
        <span style={{ fontSize: "20px", marginRight: "8px" }}>{getRankEmoji(rank)}</span>
        <span style={{ fontSize: "20px", fontWeight: "bold" }}>{rank}</span>
      </div>

      {/* Address */}
      <div
        style={{
          fontSize: "16px",
          color: "#94a3b8",
          fontFamily: "monospace",
          marginBottom: "15px",
        }}
      >
        {address.slice(0, 6)}...{address.slice(-4)}
      </div>

      {/* NFT Badge */}
      {hasNFT && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            backgroundColor: "linear-gradient(45deg, #1d4ed8, #7c3aed)",
            padding: "8px 16px",
            borderRadius: "20px",
            fontSize: "14px",
            fontWeight: "bold",
          }}
        >
          🎨 Onchain Summer 2024 NFT Holder
        </div>
      )}
    </div>,
    {
      width: 600,
      height: 400,
    },
  )
}

export const runtime = "edge"
