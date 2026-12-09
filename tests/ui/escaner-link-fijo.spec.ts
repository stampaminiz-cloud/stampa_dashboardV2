import { test, expect, type Page } from '@playwright/test'

// Link fijo del local (/escaner/l/<negocio>): sirve para todos los celulares.
// En iPhone el acceso directo tiene su propio almacenamiento, así que el
// vínculo se hace desde el ícono, no desde Safari. Corre con la API simulada:
//   BASE_URL=http://localhost:3000 npx playwright test tests/ui/escaner-link-fijo.spec.ts

const BIZ = 'a'.repeat(24)
const LOC = 'b'.repeat(24)
const CODE = `${BIZ}-${LOC}`
const IPHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1'

async function simular(page: Page) {
  const llamadas: string[] = []
  await page.route('**/api/auth/scanner-link/open', async route => {
    llamadas.push(route.request().postData() || '')
    await route.fulfill({ json: { deviceKey: 'k'.repeat(64), business: { id: BIZ, name: 'Café Raíz' }, location: { id: LOC, name: 'Centro' } } })
  })
  return llamadas
}

test('el manifest del link fijo arranca en el mismo link', async ({ request }) => {
  const r = await request.get(`/escaner/l/${CODE}/manifest.webmanifest`)
  expect(r.ok()).toBeTruthy()
  const m = await r.json()
  expect(m.start_url).toBe(`/escaner/l/${CODE}`)
  expect(m.display).toBe('standalone')
})

test('un código inválido no vincula nada', async ({ page }) => {
  const llamadas = await simular(page)
  await page.goto('/escaner/l/cualquiera')
  await expect(page.getByText('link no es válido')).toBeVisible()
  expect(llamadas).toHaveLength(0)
})

test('navegador común: vincula con el link y pide el PIN', async ({ page }) => {
  const llamadas = await simular(page)
  await page.goto(`/escaner/l/${CODE}`)
  await expect(page.getByText('Tu PIN')).toBeVisible({ timeout: 10000 })
  expect(JSON.parse(llamadas[0])).toEqual({ businessId: BIZ, locationId: LOC })
  const device = await page.evaluate(() => JSON.parse(localStorage.getItem('stampa_escaner_device') || 'null'))
  expect(device.deviceKey).toHaveLength(64)
  expect(device.businessId).toBe(BIZ)
})

test('iPhone en Safari: primero pide agregarlo a inicio, sin vincular todavía', async ({ browser }) => {
  const ctx = await browser.newContext({ userAgent: IPHONE })
  const page = await ctx.newPage()
  const llamadas = await simular(page)
  await page.goto(`/escaner/l/${CODE}`)
  await expect(page.getByText('Agregalo a tu pantalla de inicio')).toBeVisible({ timeout: 10000 })
  expect(llamadas).toHaveLength(0)
  await page.getByRole('button', { name: 'Seguir en Safari' }).click()
  await expect(page.getByText('Tu PIN')).toBeVisible()
  expect(llamadas).toHaveLength(1)
  await ctx.close()
})

test('si el celular ya está vinculado a ese local, no vuelve a pedir nada', async ({ page }) => {
  const llamadas = await simular(page)
  await page.addInitScript(([biz, loc]) => {
    if (!localStorage.getItem('stampa_escaner_device')) localStorage.setItem('stampa_escaner_device', JSON.stringify({ businessId: biz, businessName: 'Café Raíz', locationId: loc, locationName: 'Centro', deviceKey: 'k'.repeat(64) }))
  }, [BIZ, LOC])
  await page.goto(`/escaner/l/${CODE}`)
  await expect(page.getByText('Tu PIN')).toBeVisible({ timeout: 10000 })
  expect(llamadas).toHaveLength(0)
})
