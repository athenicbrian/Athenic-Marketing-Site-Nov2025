import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Athenic - Self-Custodied DeFi IRA',
    short_name: 'Athenic',
    description: 'Self-custodied DeFi in a Roth IRA or Traditional IRA',
    start_url: '/',
    display: 'standalone',
    background_color: '#000000',
    theme_color: '#6366f1', // primary-600 color
    icons: [
      {
        src: '/logo192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/logo512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  }
}

