"use client"

// Farcaster Mini App SDK integration
let sdk: any = null

if (typeof window !== "undefined") {
  import("@farcaster/miniapp-sdk").then(({ sdk: farcasterSdk }) => {
    sdk = farcasterSdk
    // Initialize the mini app
    sdk.actions.ready()
  })
}

export { sdk }
