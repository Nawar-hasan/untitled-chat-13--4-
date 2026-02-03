import { NextResponse } from "next/server"
import { learnworldsClient } from "@/lib/learnworlds-client"

/**
 * Debug API to test LearnWorlds authentication directly
 * Tests both user lookup and user creation
 */

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const action = searchParams.get("action")
  const email = searchParams.get("email")

  // Check configuration first
  const configCheck = {
    isConfigured: learnworldsClient.isConfigured(),
    hasAdminUrl: !!process.env.LEARNWORLD_ADMIN_API_URL,
    hasAdminToken: !!process.env.LEARNWORLD_ADMIN_TOKEN,
    hasClientId: !!process.env.LEARNWORLD_CLIENT_ID,
    adminUrl: process.env.LEARNWORLD_ADMIN_API_URL || "NOT SET",
  }

  if (!configCheck.isConfigured) {
    return NextResponse.json({
      success: false,
      error: "LearnWorlds client is NOT configured",
      configCheck,
      instructions: "Make sure all required environment variables are set in Vercel"
    })
  }

  if (action === "lookup" && email) {
    try {
      console.log("[Test Auth] Looking up user:", email)
      const user = await learnworldsClient.getUserByEmail(email)
      return NextResponse.json({
        success: true,
        action: "lookup",
        userFound: !!user,
        user: user ? {
          id: user.id,
          email: user.email,
          created: user.created
        } : null,
        configCheck
      })
    } catch (error: any) {
      return NextResponse.json({
        success: false,
        action: "lookup",
        error: error.message,
        configCheck
      })
    }
  }

  if (action === "create" && email) {
    try {
      console.log("[Test Auth] Creating test user:", email)
      const user = await learnworldsClient.createUser({
        email,
        username: email.split("@")[0] + "_test"
      })
      return NextResponse.json({
        success: true,
        action: "create",
        user: {
          id: user.id,
          email: user.email,
          created: user.created
        },
        configCheck
      })
    } catch (error: any) {
      return NextResponse.json({
        success: false,
        action: "create",
        error: error.message,
        configCheck
      })
    }
  }

  // Default - just return config check
  return NextResponse.json({
    configCheck,
    availableActions: [
      "?action=lookup&email=test@example.com - Look up existing user",
      "?action=create&email=test@example.com - Create a test user"
    ],
    message: "Use query parameters to test specific actions"
  })
}
