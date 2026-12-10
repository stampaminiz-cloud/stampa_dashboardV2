import { parseLinkCode } from '@/lib/escaner'

// Manifest del link fijo del local: el acceso directo arranca en el mismo
// link, así el ícono sabe de qué local es aunque tenga su propio almacenamiento
// (iPhone). El manifest común (/escaner.webmanifest) arranca en /escaner.
export async function GET(_req: Request, { params }: { params: Promise<{ code: string }> }) {
  const { code } = await params
  if (!parseLinkCode(code)) return new Response('Not found', { status: 404 })
  const start = `/escaner/l/${code}`
  return Response.json({
    name: 'Stampa Escáner',
    short_name: 'Escáner',
    start_url: start,
    scope: '/escaner',
    display: 'standalone',
    background_color: '#F1F3EE',
    theme_color: '#F1F3EE',
    icons: [
      { src: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
      { src: '/icon.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
    ],
  }, { headers: { 'Content-Type': 'application/manifest+json', 'Cache-Control': 'public, max-age=3600' } })
}
