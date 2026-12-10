import type { Metadata } from 'next'
import { parseLinkCode } from '@/lib/escaner'

// Mismo manifest que /escaner pero con este link como inicio del acceso directo.
export async function generateMetadata({ params }: { params: Promise<{ code: string }> }): Promise<Metadata> {
  const { code } = await params
  return parseLinkCode(code) ? { manifest: `/escaner/l/${code}/manifest.webmanifest` } : {}
}

export default function LinkFijoLayout({ children }: { children: React.ReactNode }) {
  return children
}
