import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'GitHub Changelog Autopilot — Auto-generate changelogs from Git commits',
  description: 'Analyzes commit messages and generates formatted changelogs with categorization. Built for open source maintainers and SaaS founders.',
  openGraph: {
    title: 'GitHub Changelog Autopilot',
    description: 'Auto-generate changelogs from Git commits using AI.',
    type: 'website'
  }
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="79c7bffc-7a99-4e18-baf9-54146427c7c4"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
