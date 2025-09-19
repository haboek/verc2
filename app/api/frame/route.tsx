import { type NextRequest } from "next/server"
import { FrameRequest, getFrameMessage, getFrameHtmlResponse } from "@coinbase/onchainkit"

export async function POST(req: NextRequest) {
  const body = await req.json() as FrameRequest
  const { message } = await getFrameMessage(body)
  const address = message?.interactor?.verified_accounts?.[0] || ""

  // Logic to get score and rank for the address
  // Replace with your actual logic
  const score = "85"
  const rank = "42"
  const hasNFT = true

  return getFrameHtmlResponse({
    buttons: [
      {
        label: "Check Your Score",
        action: "link",
        target: `${req.nextUrl.origin}`
      },
      {
        label: "View Leaderboard",
        action: "link",
        target: `${req.nextUrl.origin}`
      }
    ],
    image: {
      src: `${req.nextUrl.origin}/api/frame/image?address=${encodeURIComponent(address)}&score=${score}&rank=${encodeURIComponent(rank)}&hasNFT=${hasNFT}`,
      aspectRatio: "1.91:1"
    },
    title: "Base Chain Score Results",
    ogDescription: `${address.slice(0, 6)}...${address.slice(-4)} scored ${score}/100 on Base chain!`
  })
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const address = searchParams.get("address")
  const score = searchParams.get("score")
  const rank = searchParams.get("rank")
  const hasNFT = searchParams.get("hasNFT") === "true"

  if (!address || !score || !rank) {
    return new Response("Missing parameters", { status: 400 })
  }

  return getFrameHtmlResponse({
    buttons: [
      {
        label: "Check Your Score",
        action: "link",
        target: `${request.nextUrl.origin}`
      },
      {
        label: "View Leaderboard",
        action: "link",
        target: `${request.nextUrl.origin}`
      }
    ],
    image: {
      src: `${request.nextUrl.origin}/api/frame/image?address=${encodeURIComponent(address)}&score=${score}&rank=${encodeURIComponent(rank)}&hasNFT=${hasNFT}`,
      aspectRatio: "1.91:1"
    },
    title: "Base Chain Score Results",
    ogDescription: `${address.slice(0, 6)}...${address.slice(-4)} scored ${score}/100 on Base chain!`
  })
}
