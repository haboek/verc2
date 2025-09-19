"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Trophy, Medal, Award, Share2, TrendingUp } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface LeaderboardEntry {
  rank: number
  address: string
  ens?: string
  score: number
  tier: string
  change: number
  transactions: number
  protocols: number
}

export function Leaderboard() {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([])
  const [loading, setLoading] = useState(true)
  const { toast } = useToast()

  useEffect(() => {
    // Simulate API call to fetch leaderboard data
    setTimeout(() => {
      const mockLeaderboard: LeaderboardEntry[] = [
        {
          rank: 1,
          address: "0x1234...5678",
          ens: "vitalik.eth",
          score: 98,
          tier: "Onchain Legend",
          change: 2,
          transactions: 15420,
          protocols: 89,
        },
        {
          rank: 2,
          address: "0x2345...6789",
          ens: "hayden.eth",
          score: 95,
          tier: "Onchain Native",
          change: -1,
          transactions: 12890,
          protocols: 76,
        },
        {
          rank: 3,
          address: "0x3456...7890",
          score: 92,
          tier: "Onchain Native",
          change: 1,
          transactions: 11250,
          protocols: 68,
        },
        {
          rank: 4,
          address: "0x4567...8901",
          ens: "defi_chad.eth",
          score: 89,
          tier: "Onchain Pro",
          change: 0,
          transactions: 9870,
          protocols: 54,
        },
        {
          rank: 5,
          address: "0x5678...9012",
          score: 86,
          tier: "Onchain Pro",
          change: 3,
          transactions: 8650,
          protocols: 47,
        },
        {
          rank: 6,
          address: "0x6789...0123",
          ens: "yield_farmer.eth",
          score: 83,
          tier: "Onchain Explorer",
          change: -2,
          transactions: 7420,
          protocols: 41,
        },
        {
          rank: 7,
          address: "0x7890...1234",
          score: 80,
          tier: "Onchain Explorer",
          change: 1,
          transactions: 6890,
          protocols: 38,
        },
        {
          rank: 8,
          address: "0x8901...2345",
          score: 77,
          tier: "Onchain Explorer",
          change: -1,
          transactions: 5960,
          protocols: 32,
        },
      ]
      setLeaderboard(mockLeaderboard)
      setLoading(false)
    }, 1500)
  }, [])

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="h-5 w-5 text-yellow-500" />
      case 2:
        return <Medal className="h-5 w-5 text-gray-400" />
      case 3:
        return <Award className="h-5 w-5 text-amber-600" />
      default:
        return <span className="text-sm font-bold text-muted-foreground">#{rank}</span>
    }
  }

  const getTierColor = (tier: string) => {
    switch (tier) {
      case "Onchain Legend":
        return "bg-gradient-to-r from-yellow-400 to-orange-500 text-white"
      case "Onchain Native":
        return "bg-primary text-primary-foreground"
      case "Onchain Pro":
        return "bg-secondary text-secondary-foreground"
      case "Onchain Explorer":
        return "bg-chart-2 text-white"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const getChangeIcon = (change: number) => {
    if (change > 0) {
      return <TrendingUp className="h-3 w-3 text-green-500" />
    } else if (change < 0) {
      return <TrendingUp className="h-3 w-3 text-red-500 rotate-180" />
    }
    return <div className="w-3 h-3 rounded-full bg-gray-300" />
  }

  const shareLeaderboard = () => {
    const text = `🏆 Onchain Leaderboard Top 3:\n\n1. ${leaderboard[0]?.ens || leaderboard[0]?.address} - ${leaderboard[0]?.score}/100\n2. ${leaderboard[1]?.ens || leaderboard[1]?.address} - ${leaderboard[1]?.score}/100\n3. ${leaderboard[2]?.ens || leaderboard[2]?.address} - ${leaderboard[2]?.score}/100\n\nCheck your ranking!`
    const url = `https://warpcast.com/~/compose?text=${encodeURIComponent(text)}`
    window.open(url, "_blank")

    toast({
      title: "Shared to Warpcast!",
      description: "The leaderboard has been shared",
    })
  }

  if (loading) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center py-12">
          <div className="text-center space-y-2">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
            <p className="text-muted-foreground">Loading leaderboard...</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Trophy className="h-5 w-5 text-primary" />
            Onchain Leaderboard
          </CardTitle>
          <CardDescription>Top performers ranked by their onchain activity and reputation</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {leaderboard.map((entry) => (
              <div
                key={entry.rank}
                className="flex items-center justify-between p-4 bg-card rounded-lg border hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center w-8">{getRankIcon(entry.rank)}</div>

                  <Avatar className="h-10 w-10">
                    <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                      {entry.ens ? entry.ens.slice(0, 2).toUpperCase() : entry.address.slice(2, 4).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>

                  <div>
                    <div className="font-semibold">
                      {entry.ens || `${entry.address.slice(0, 6)}...${entry.address.slice(-4)}`}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {entry.transactions.toLocaleString()} txs • {entry.protocols} protocols
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1">
                    {getChangeIcon(entry.change)}
                    <span className="text-xs text-muted-foreground">
                      {entry.change > 0 ? `+${entry.change}` : entry.change}
                    </span>
                  </div>

                  <Badge className={getTierColor(entry.tier)}>{entry.tier}</Badge>

                  <div className="text-right">
                    <div className="text-xl font-bold text-primary">{entry.score}</div>
                    <div className="text-xs text-muted-foreground">score</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Button onClick={shareLeaderboard} className="w-full bg-transparent" variant="outline">
        <Share2 className="h-4 w-4 mr-2" />
        Share Leaderboard to Warpcast
      </Button>
    </div>
  )
}
