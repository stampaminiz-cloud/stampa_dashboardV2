import { test, expect, type Page } from '@playwright/test'

// Equipo → Sumar: cada empleado tiene su celular, así que no hay "celular del
// local" ni QR para escanear. Se suma a la persona y se le manda el link por
// WhatsApp o se copia. Corre con la API simulada:
//   BASE_URL=http://localhost:3100 npx playwright test tests/ui/equipo-sumar-sin-qr.spec.ts

const BIZ = 'a'.repeat(24)
const LOC = 'b'.repeat(24)
const LOCATION = {
  id: LOC, name: 'Centro', address: '', mapsUrl: '', lat: null, lng: null, hasCoords: false, isPrimary: true,
  status: 'active', hours: [], hoursSummary: '', openNow: null, deviceCode: `stampa-device:${BIZ}`, signupUrl: '',
}
const JULIETA = { _id: 'u1', fullName: 'Julieta Pérez', role: 'scanner', status: 'active', email: '' }

async function simular(page: Page) {
  const wa: string[] = []
  await page.addInitScript(([biz]) => {
    localStorage.setItem('stampa_token', 'token-de-prueba')
    localStorage.setItem('stampa_business_id', biz)
  }, [BIZ])
  await page.context().route('https://wa.me/**', async route => { wa.push(route.request().url()); await route.fulfill({ body: 'ok' }) })
  await page.route('**/api/**', async route => {
    const url = new URL(route.request().url())
    const p = url.pathname
    const m = route.request().method()
    if (p === '/api/auth/me') return route.fulfill({ json: { owner: { id: 'o1', email: 'dueno@test.com', fullName: 'Dueño', plan: 'Pro', maxLocations: 3, role: 'owner' }, businesses: [{ _id: BIZ, name: 'Café Raíz', slug: 'cafe-raiz', sector: 'cafeteria', timezone: 'America/Argentina/Buenos_Aires', region: 'AR', inactiveDays: 30, alerts: { newCustomer: true, nearPrize: true, weeklyDigest: false } }] } })
    if (p.endsWith('/team') && m === 'GET') return route.fulfill({ json: [JULIETA] })
    if (p.endsWith('/team') && m === 'POST') {
      const body = route.request().postDataJSON()
      return route.fulfill({ json: { id: 'u2', fullName: body.fullName, role: body.role, status: 'active', email: '' } })
    }
    if (p.endsWith('/locations')) return route.fulfill({ json: { locations: [LOCATION], max: 3, activeCount: 1, plan: 'Pro', tools: true } })
    if (p.endsWith('/scanner-links')) return route.fulfill({ json: { devices: [] } })
    if (p.endsWith('/cards')) return route.fulfill({ json: [] })
    return route.fulfill({ status: 404, json: { error: 'sin_simular' } })
  })
  return wa
}

async function irAEquipo(page: Page) {
  await page.goto('/dashboard')
  await page.getByText('Equipo', { exact: true }).first().click()
  await expect(page.locator('.hd-title')).toHaveText('Equipo', { timeout: 20000 })
  await expect(page.getByText('Julieta Pérez')).toBeVisible()
}

test('Sumar abre directo el alta de la persona, sin elegir entre persona y celular', async ({ page }) => {
  await simular(page)
  await irAEquipo(page)
  await page.getByRole('button', { name: 'Sumar' }).click()
  await expect(page.getByText('Paso 1 de 2')).toBeVisible()
  await expect(page.getByText('Un celular del local')).toHaveCount(0)
})

test('al crear un empleado se le manda el link por WhatsApp o se copia, sin QR', async ({ page, context }) => {
  const wa = await simular(page)
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await irAEquipo(page)
  await page.getByRole('button', { name: 'Sumar' }).click()
  await page.getByRole('button', { name: /Escanea en el mostrador/ }).click()
  await page.getByPlaceholder('Ej: Julieta Pérez').fill('Camila Ruiz')
  const pin = (await page.locator('.us-pin-num').first().textContent())!.trim()
  await page.getByRole('button', { name: 'Crear empleado' }).click()
  await expect(page.getByText('Camila ya puede escanear.')).toBeVisible()
  await expect(page.getByText(`/escaner/l/${BIZ}`)).toBeVisible()
  await expect(page.getByAltText(/QR/)).toHaveCount(0)

  await page.getByRole('button', { name: 'Copiar link' }).click()
  await expect(page.getByText(/Link copiado/)).toBeVisible()
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain(`/escaner/l/${BIZ}`)

  await page.getByRole('button', { name: 'Mandar por WhatsApp' }).click()
  await expect.poll(() => wa.length).toBe(1)
  const texto = decodeURIComponent(wa[0])
  expect(texto).toContain(`/escaner/l/${BIZ}`)
  expect(texto).toContain('Camila')
  expect(texto).not.toContain(pin) // el PIN se dice en persona, no va en el mensaje
})

test('cada empleado que escanea tiene su botón Mandar link, también sin QR', async ({ page }) => {
  const wa = await simular(page)
  await irAEquipo(page)
  await page.getByRole('button', { name: 'Mandar link' }).click()
  await expect(page.getByText(`/escaner/l/${BIZ}`)).toBeVisible()
  await expect(page.getByAltText(/QR/)).toHaveCount(0)
  await page.getByRole('button', { name: 'Mandar por WhatsApp' }).click()
  await expect.poll(() => wa.length).toBe(1)
  expect(decodeURIComponent(wa[0])).toContain('Julieta')
})
