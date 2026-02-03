#!/usr/bin/env node

import * as fs from "fs"
import * as path from "path"

interface EnvVariable {
  name: string
  required: boolean
  type: "string" | "number" | "boolean"
  description: string
}

const ENV_VARIABLES: EnvVariable[] = [
  { name: "LEARNWORLD_API_URL", required: true, type: "string", description: "LearnWorlds API URL (Server only)" },
  { name: "LEARNWORLD_API_KEY", required: false, type: "string", description: "LearnWorlds API Key (Server only)" },
  { name: "LEARNWORLD_SCHOOL_ID", required: false, type: "string", description: "LearnWorlds School ID (Server only)" },
  {
    name: "LEARNWORLD_WEBHOOK_SECRET",
    required: false,
    type: "string",
    description: "LearnWorlds Webhook Secret (Server only)",
  },

  // Site Config
  { name: "NEXT_PUBLIC_SITE_URL", required: true, type: "string", description: "Site URL" },
  { name: "NODE_ENV", required: true, type: "string", description: "Environment (development/production)" },

  // JWT
  { name: "JWT_SECRET", required: true, type: "string", description: "JWT Secret" },
  { name: "JWT_EXPIRATION", required: false, type: "string", description: "JWT Expiration (e.g., 24h)" },

  // Email
  { name: "SMTP_HOST", required: false, type: "string", description: "SMTP Host" },
  { name: "SMTP_PORT", required: false, type: "number", description: "SMTP Port" },
  { name: "SMTP_USER", required: false, type: "string", description: "SMTP User" },
  { name: "SMTP_PASSWORD", required: false, type: "string", description: "SMTP Password" },
  { name: "SMTP_FROM", required: false, type: "string", description: "SMTP From Email" },

  // WhatsApp
  { name: "WHATSAPP_API_URL", required: false, type: "string", description: "WhatsApp API URL" },
  { name: "WHATSAPP_API_TOKEN", required: false, type: "string", description: "WhatsApp API Token" },
  { name: "NEXT_PUBLIC_WHATSAPP_PHONE", required: false, type: "string", description: "WhatsApp Phone" },

  // SMS
  { name: "TWILIO_ACCOUNT_SID", required: false, type: "string", description: "Twilio Account SID" },
  { name: "TWILIO_AUTH_TOKEN", required: false, type: "string", description: "Twilio Auth Token" },
  { name: "TWILIO_PHONE_NUMBER", required: false, type: "string", description: "Twilio Phone Number" },

  // Analytics
  { name: "NEXT_PUBLIC_GA_ID", required: false, type: "string", description: "Google Analytics ID" },
  { name: "NEXT_PUBLIC_GTM_ID", required: false, type: "string", description: "Google Tag Manager ID" },

  // Debug
  { name: "NEXT_PUBLIC_DEBUG_MODE", required: false, type: "boolean", description: "Debug Mode" },
  { name: "LOG_LEVEL", required: false, type: "string", description: "Log Level (info/debug/error)" },
]

function validateEnv(): void {
  const envPath = path.join(process.cwd(), ".env.local")

  console.log("\n🔍 Validating environment variables...\n")

  if (!fs.existsSync(envPath)) {
    console.log("❌ .env.local file not found!")
    console.log("📝 Please create it by running: cp .env.example .env.local\n")
    process.exit(1)
  }

  const envContent = fs.readFileSync(envPath, "utf-8")
  const envLines = envContent.split("\n")
  const envMap = new Map<string, string>()

  envLines.forEach((line) => {
    const trimmed = line.trim()
    if (trimmed && !trimmed.startsWith("#")) {
      const [key, ...valueParts] = trimmed.split("=")
      if (key) {
        envMap.set(key, valueParts.join("="))
      }
    }
  })

  let errors = 0
  let warnings = 0

  ENV_VARIABLES.forEach((variable) => {
    const value = envMap.get(variable.name)

    if (!value || value === "") {
      if (variable.required) {
        console.log(`❌ REQUIRED: ${variable.name}`)
        console.log(`   ${variable.description}\n`)
        errors++
      } else {
        console.log(`⚠️  OPTIONAL: ${variable.name} (not set)`)
        warnings++
      }
    } else {
      // Check if it's a placeholder
      if (value.includes("<<") || value.includes("your_") || value.includes("xxxxx") || value.includes("...")) {
        console.log(`⚠️  PLACEHOLDER: ${variable.name}`)
        console.log(`   Value: ${value.substring(0, 40)}...`)
        console.log(`   Please replace with actual value\n`)
        warnings++
      } else {
        console.log(`✅ ${variable.name}`)
      }
    }
  })

  console.log("\n" + "=".repeat(60))
  console.log(`📊 Summary: ${errors} errors, ${warnings} warnings`)
  console.log("=".repeat(60) + "\n")

  if (errors > 0) {
    console.log("❌ Validation FAILED - Please set all required variables\n")
    process.exit(1)
  } else if (warnings > 0) {
    console.log("⚠️  Validation PASSED with warnings")
    console.log("   Project will run in MOCK MODE until LearnWorlds credentials are added\n")
  } else {
    console.log("✅ All variables are properly configured!\n")
  }
}

validateEnv()
