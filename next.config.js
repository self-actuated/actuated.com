const {
  PHASE_DEVELOPMENT_SERVER,
} = require('next/constants')

/** @type {import('next').NextConfig} */
module.exports = (phase) => {
  const isDev = phase === PHASE_DEVELOPMENT_SERVER

  const DEV_URL = process.env.DEV_URL || "http://localhost:3000"

  const env = {
    PUBLIC_URL: isDev ? DEV_URL : "https://actuated.com",
    ACTUATED_PREVIEW: process.env.ACTUATED_PREVIEW || (isDev ? "1" : "0")
  }

  return {
    env,
    reactStrictMode: true,
    trailingSlash: true,
    output: 'export', // This tells Next.js to produce a static HTML export
    distDir: 'build',
  }
}
