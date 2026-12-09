'use client'
import { ESCANER_CSS } from './estilos'

// iPhone, abriendo el link fijo en Safari: antes de vincular se pide agregarlo
// a la pantalla de inicio (el ícono se vincula solo al abrirlo).
export function AgregarAInicio({ onSkip }: { onSkip: () => void }) {
  return (
    <div className="esc-root">
      <style>{ESCANER_CSS}</style>
      <div className="esc-screen">
        <div className="esc-body" style={{ paddingTop: 36 }}>
          <div className="esc-tip">
            <h2>Agregalo a tu pantalla de inicio</h2>
            <p>Así abrís el escáner como una app, sin buscar el link cada vez.</p>
            <ol>
              <li>Tocá el botón <b>Compartir</b>, el cuadrado con la flecha hacia arriba.</li>
              <li>Elegí <b>Agregar a inicio</b> y tocá <b>Agregar</b>.</li>
              <li>Abrí el ícono <b>Escáner</b> y entrá con tu PIN.</li>
            </ol>
          </div>
          <button type="button" className="esc-link" onClick={onSkip}>Seguir en Safari</button>
        </div>
      </div>
    </div>
  )
}
