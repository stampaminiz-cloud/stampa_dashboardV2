// qr-scanner apaga la cámara al salir de la pestaña y la vuelve a prender solo
// al volver, sin atrapar el error: si el celular no la devuelve, quedaba el
// video en negro y un "Camera not found." sin atrapar (Sentry, 22/12/2026).
// Esto envuelve start() para enterarse de TODOS los encendidos, también de ese.
export function vigilarEncendido(s: { start(): Promise<void> }, alPrender: () => void, alFallar: () => void) {
  const start = s.start.bind(s)
  s.start = () => {
    const encendido = start()
    encendido.then(alPrender, alFallar)
    return encendido
  }
}
