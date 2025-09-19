"use client"
import { OnchainScoreChecker } from "@/components/onchain-score-checker"
import { Leaderboard } from "@/components/leaderboard"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Activity, Trophy, Zap } from "lucide-react"

export default function OnchainMiniApps() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Zap className="h-8 w-8 text-primary" />
            <h1 className="text-3xl font-bold text-foreground">Onchain Mini Apps</h1>
          </div>
          <p className="text-muted-foreground text-lg">
            Discover your onchain reputation and share it with the Farcaster community
          </p>
        </div>

        {/* Mini Apps Tabs */}
        <Tabs defaultValue="score-checker" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8">
            <TabsTrigger value="score-checker" className="flex items-center gap-2">
              <Activity className="h-4 w-4" />
              Score Checker
            </TabsTrigger>
            <TabsTrigger value="leaderboard" className="flex items-center gap-2">
              <Trophy className="h-4 w-4" />
              Leaderboard
            </TabsTrigger>
          </TabsList>

          <TabsContent value="score-checker">
            <OnchainScoreChecker />
          </TabsContent>

          <TabsContent value="leaderboard">
            <Leaderboard />
          </TabsContent>
        </Tabs>

        {/* Footer */}
        <div className="text-center mt-12 pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground">Built for Farcaster • Share your onchain reputation</p>
        </div>
      </div>
    </div>
  )
}
