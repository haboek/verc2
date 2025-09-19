"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Share2, Wallet, TrendingUp, Calendar, DollarSign, ImageIcon } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface OnchainScore {
  address: string
  score: number
  rank: string
  metrics: {
    baseTransactionCount: number
    baseDaysActive: number
    baseTotalVolume: string
    baseProtocols: number
    hasOnchainSummer2024NFT: boolean
    baseNFTCount: number
  }
}

export function OnchainScoreChecker() {
  const [address, setAddress] = useState("")
  const [loading, setLoading] = useState(false)
  const [score, setScore] = useState<OnchainScore | null>(null)
  const { toast } = useToast()

  const checkScore = async () => {
    if (!address) {
      toast({
        title: "Address Required",
        description: "Please enter a wallet address to check",
        variant: "destructive",
      })
      return
    }

    setLoading(true)

    setTimeout(() => {
      const hasOnchainSummer = Math.random() > 0.6 // 40% chance of having Onchain Summer NFT
      const baseScore = Math.floor(Math.random() * 70) + 10
      const nftBonus = hasOnchainSummer ? 15 : 0
      const finalScore = Math.min(100, baseScore + nftBonus)

      const mockScore: OnchainScore = {
        address: address,
        score: finalScore,
        rank:
          finalScore >= 80
            ? "Base Native"
            : finalScore >= 60
              ? "Base Builder"
              : finalScore >= 40
                ? "Base Explorer"
                : "Base Newcomer",
        metrics: {
          baseTransactionCount: Math.floor(Math.random() * 2000) + 50,
          baseDaysActive: Math.floor(Math.random() * 200) + 10,
          baseTotalVolume: `$${(Math.random() * 50000).toFixed(0)}`,
          baseProtocols: Math.floor(Math.random() * 25) + 3,
          hasOnchainSummer2024NFT: hasOnchainSummer,
          baseNFTCount: Math.floor(Math.random() * 20) + (hasOnchainSummer ? 1 : 0),
        },
      }
      setScore(mockScore)
      setLoading(false)
    }, 2000)
  }

  const shareToWarpcast = () => {
    if (!score) return

    const frameUrl = `${window.location.origin}/api/frame?address=${encodeURIComponent(score.address)}&score=${score.score}&rank=${encodeURIComponent(score.rank)}&hasNFT=${score.metrics.hasOnchainSummer2024NFT}`

    const text = `🔵 Just checked my Base Chain Score!\n\n${score.metrics.hasOnchainSummer2024NFT ? "🎨 Onchain Summer 2024 NFT Holder\n" : ""}Check yours too! 🚀`

    const warpcastUrl = `https://warpcast.com/~/compose?text=${encodeURIComponent(text)}&embeds[]=${encodeURIComponent(frameUrl)}`
    window.open(warpcastUrl, "_blank")

    toast({
      title: "Shared to Warpcast!",
      description: "Your Base chain score frame has been shared to the Farcaster community",
    })
  }

  const getRankColor = (rank: string) => {
    switch (rank) {
      case "Base Native":
        return "bg-blue-600 text-white"
      case "Base Builder":
        return "bg-blue-500 text-white"
      case "Base Explorer":
        return "bg-blue-400 text-white"
      default:
        return "bg-blue-300 text-blue-900"
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center">
              <div className="w-3 h-3 bg-white rounded-full"></div>
            </div>
            Check Your Base Chain Score
          </CardTitle>
          <CardDescription>
            Enter your wallet address to discover your Base chain activity and Onchain Summer 2024 NFT status
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="address">Wallet Address</Label>
            <Input
              id="address"
              placeholder="0x... or ENS name"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="font-mono"
            />
          </div>
          <Button onClick={checkScore} disabled={loading} className="w-full bg-blue-600 hover:bg-blue-700">
            {loading ? "Analyzing Base Activity..." : "Check Base Score"}
          </Button>
        </CardContent>
      </Card>

      {score && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Your Base Chain Score</span>
              <Badge className={getRankColor(score.rank)}>{score.rank}</Badge>
            </CardTitle>
            <CardDescription className="font-mono text-xs">
              {score.address.slice(0, 6)}...{score.address.slice(-4)}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Score Display */}
            <div className="text-center space-y-2">
              <div className="text-4xl font-bold text-blue-600">{score.score}/100</div>
              <Progress value={score.score} className="w-full" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-3 bg-card rounded-lg border">
                <TrendingUp className="h-5 w-5 text-blue-500" />
                <div>
                  <div className="text-sm text-muted-foreground">Base Transactions</div>
                  <div className="font-semibold">{score.metrics.baseTransactionCount.toLocaleString()}</div>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-card rounded-lg border">
                <Calendar className="h-5 w-5 text-blue-500" />
                <div>
                  <div className="text-sm text-muted-foreground">Days on Base</div>
                  <div className="font-semibold">{score.metrics.baseDaysActive}</div>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-card rounded-lg border">
                <DollarSign className="h-5 w-5 text-blue-500" />
                <div>
                  <div className="text-sm text-muted-foreground">Base Volume</div>
                  <div className="font-semibold">{score.metrics.baseTotalVolume}</div>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-card rounded-lg border">
                <Wallet className="h-5 w-5 text-blue-500" />
                <div>
                  <div className="text-sm text-muted-foreground">Base Protocols</div>
                  <div className="font-semibold">{score.metrics.baseProtocols}</div>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border">
                <ImageIcon className="h-6 w-6 text-blue-600" />
                <div className="flex-1">
                  <div className="font-semibold">Onchain Summer 2024 NFT</div>
                  <div className="text-sm text-muted-foreground">
                    {score.metrics.hasOnchainSummer2024NFT ? "✅ Verified Holder (+15 points)" : "❌ Not Found"}
                  </div>
                </div>
                {score.metrics.hasOnchainSummer2024NFT && (
                  <Badge className="bg-gradient-to-r from-blue-500 to-purple-500 text-white">OCS 2024</Badge>
                )}
              </div>

              <div className="flex items-center gap-3 p-3 bg-card rounded-lg border">
                <ImageIcon className="h-5 w-5 text-blue-500" />
                <div>
                  <div className="text-sm text-muted-foreground">Total Base NFTs</div>
                  <div className="font-semibold">{score.metrics.baseNFTCount}</div>
                </div>
              </div>
            </div>

            {/* Share Button */}
            <Button onClick={shareToWarpcast} className="w-full bg-blue-600 hover:bg-blue-700">
              <Share2 className="h-4 w-4 mr-2" />
              Share to Warpcast
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
