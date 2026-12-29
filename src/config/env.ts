function requiredEnv(name: string): string {
  const value = import.meta.env[name]

  if (!value?.trim()) {
    throw new Error(`Missing required environment variable: ${name}. Copy .env.example to .env and set its value.`)
  }

  return value.trim()
}

function optionalEnv(name: string): string | null {
  const value = import.meta.env[name]?.trim()
  return value || null
}

export const env = {
  firebaseApiKey: requiredEnv('VITE_FIREBASE_API_KEY'),
  firebaseAuthDomain: requiredEnv('VITE_FIREBASE_AUTH_DOMAIN'),
  firebaseProjectId: requiredEnv('VITE_FIREBASE_PROJECT_ID'),
  firebaseAppId: requiredEnv('VITE_FIREBASE_APP_ID'),
  adminUid: requiredEnv('VITE_ADMIN_UID'),
  driverUid: requiredEnv('VITE_DRIVER_UID'),
  adminEmail: requiredEnv('VITE_ADMIN_EMAIL'),
  driverEmail: requiredEnv('VITE_DRIVER_EMAIL'),
  adminDemoPassword: optionalEnv('VITE_ADMIN_DEMO_PASSWORD'),
  driverDemoPassword: optionalEnv('VITE_DRIVER_DEMO_PASSWORD'),
} as const
