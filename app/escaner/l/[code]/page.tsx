'use client'
// Link fijo del local (Equipo → Celulares del local): lo abre cualquier
// empleado, una vez por celular. En iPhone el acceso directo a la pantalla de
// inicio guarda sus datos aparte de Safari, así que primero se pide agregarlo
// y el vínculo se hace desde el ícono (que abre este mismo link).
import { useCallback, useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { EscanerApp } from '@/components/escaner/EscanerApp'
import { AgregarAInicio } from '@/components/escaner/AgregarAInicio'
import { escaner, getDevice, setDevice, setToken, setTipPending, parseLinkCode, type EscanerError } from '@/lib/escaner'

const standalone = () => (navigator as unknown as { standalone?: boolean }).standalone === true || window.matchMedia('(display-mode: standalone)').matches

export default function LinkFijoPage() {
  const { code } = useParams<{ code: string }>()
  const [state, setState] = useState<'start' | 'ios' | 'linking' | 'ok' | { error: string }>('start')

  const link = useCallback(async () => {
    const p = parseLinkCode(String(code || ''))
    if (!p) return
    setState('linking')
    try {
      const r = await escaner.openLink(p.businessId, p.locationId)
      setToken(null)
      setDevice({ businessId: r.business.id, businessName: r.business.name, locationId: r.location.id, locationName: r.location.name, deviceKey: r.deviceKey })
      // El consejo de "agregar a inicio" ya no hace falta si se abrió desde el ícono.
      setTipPending(!standalone())
      setState('ok')
    } catch (e) { setState({ error: (e as EscanerError).message }) }
  }, [code])

  useEffect(() => {
    const p = parseLinkCode(String(code || ''))
    if (!p) { setState({ error: 'Este link no es válido. Pedile al dueño uno nuevo desde Equipo.' }); return }
    const d = getDevice()
    if (d && d.businessId === p.businessId) { setState('ok'); return }
    if (/iPhone|iPad|iPod/.test(navigator.userAgent) && !standalone()) { setState('ios'); return }
    link()
  }, [code, link])

  if (state === 'ok') return <EscanerApp />
  if (state === 'ios') return <AgregarAInicio onSkip={link} />
  return (
    <div style={{ minHeight: '100dvh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24, background: 'var(--s-salvia)', fontFamily: 'var(--font-body)', textAlign: 'center' }}>
      {typeof state === 'string'
        ? <p>Vinculando este celular...</p>
        : <div style={{ maxWidth: 360, display: 'flex', flexDirection: 'column', gap: 12 }}>
            <b style={{ fontSize: 20 }}>No pudimos vincular este celular</b>
            <span style={{ color: 'rgb(var(--s-tinta-rgb) / .62)' }}>{state.error}</span>
          </div>}
    </div>
  )
}
