import { test, expect, type Page } from '@playwright/test'

// La cámara se apaga al salir de la pestaña y se vuelve a prender sola al
// volver. Si ahí el celular no la devuelve, tiene que avisarse (no quedar en
// negro ni tirar un error sin atrapar: Sentry, 22/12, "Camera not found.").
// Corre con la API simulada y una cámara falsa:
//   BASE_URL=http://localhost:3000 npx playwright test tests/ui/escaner-camara.spec.ts

test.use({
  permissions: ['camera'],
  launchOptions: { args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream'] },
})

const BIZ = 'a'.repeat(24)

async function preparar(page: Page, guardado: Record<string, unknown>) {
  await page.addInitScript(datos => {
    for (const [k, v] of Object.entries(datos)) localStorage.setItem(k, JSON.stringify(v))
    const w = window as any
    w.__rechazos = []
    window.addEventListener('unhandledrejection', e => w.__rechazos.push(String(e.reason)))
    const md = navigator.mediaDevices
    const real = md.getUserMedia.bind(md)
    md.getUserMedia = c => (w.__sinCamara ? Promise.reject(new DOMException('ocupada', 'NotReadableError')) : real(c))
  }, guardado)
  await page.route('**/api/**', route => {
    const url = route.request().url()
    if (url.includes('/api/scanner/me')) {
      return route.fulfill({ json: { business: { id: BIZ, name: 'Café Raíz' }, scanner: { id: 's1', fullName: 'Ana', role: 'scanner' }, location: { id: 'l1', name: 'Centro', multi: false }, today: { mine: 0, total: 0 } } })
    }
    if (url.includes('/api/screen/status')) {
      return route.fulfill({ json: { business: { name: 'Café Raíz' }, location: { name: 'Centro' }, screen: { name: '' }, active: true, reason: null, message: null } })
    }
    if (url.includes('/api/screen/brand')) return route.fulfill({ json: { cards: [] } })
    return route.fulfill({ json: {} })
  })
}

// Salir de la pestaña y volver, con la cámara ya sin poder abrirse.
async function salirYVolver(page: Page) {
  const ocultar = (oculto: boolean) => page.evaluate(o => {
    Object.defineProperty(document, 'hidden', { configurable: true, get: () => o })
    document.dispatchEvent(new Event('visibilitychange'))
  }, oculto)
  await ocultar(true)
  await page.waitForFunction(() => !document.querySelector('video')?.srcObject)
  await page.evaluate(() => { (window as any).__sinCamara = true })
  await ocultar(false)
}

const prendida = (page: Page) => page.waitForFunction(() => !!document.querySelector('video')?.srcObject && !document.body.innerText.includes('Prendiendo'))

const casos = [
  {
    nombre: 'escáner', ruta: '/escaner',
    guardado: {
      stampa_escaner_token: 't',
      stampa_escaner_device: { businessId: BIZ, businessName: 'Café Raíz', locationId: null, locationName: null },
      stampa_escaner_vio_bienvenida: [`${BIZ}:s1`],
    },
    aviso: 'No pudimos usar la cámara',
  },
  { nombre: 'pantalla', ruta: '/pantalla', guardado: { stampa_pantalla: { key: 'k', businessName: 'Café Raíz' } }, aviso: 'Permití la cámara' },
]

for (const c of casos) {
  test(`${c.nombre}: si la cámara no vuelve, avisa y deja reintentar`, async ({ page }) => {
    await preparar(page, c.guardado)
    await page.goto(c.ruta)
    await prendida(page)

    await salirYVolver(page)
    await expect(page.getByText(c.aviso)).toBeVisible()
    expect(await page.evaluate(() => (window as any).__rechazos)).toEqual([])

    await page.evaluate(() => { (window as any).__sinCamara = false })
    await page.getByRole('button', { name: 'Reintentar' }).click()
    await prendida(page)
    await expect(page.getByText(c.aviso)).toBeHidden()
  })
}
