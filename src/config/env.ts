function requiredEnv(name: string): string {
  const value = import.meta.env[name]

  if (!value?.trim()) {
    throw new Error(`Missing required environment variable: ${name}. Copy .env.example to .env and set its value.`)
  }

  return value.trim()
}

export const env = {
  firebaseApiKey: requiredEnv('VITE_FIREBASE_API_KEY'),
  firebaseAuthDomain: requiredEnv('VITE_FIREBASE_AUTH_DOMAIN'),
  firebaseProjectId: requiredEnv('VITE_FIREBASE_PROJECT_ID'),
  firebaseAppId: requiredEnv('VITE_FIREBASE_APP_ID'),
  adminEmail: requiredEnv('VITE_ADMIN_EMAIL'),
  driverEmail: requiredEnv('VITE_DRIVER_EMAIL'),
  driverUid: requiredEnv('VITE_DRIVER_UID'),
} as const
