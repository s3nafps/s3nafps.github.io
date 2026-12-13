// Run against the built site with pnpm preview running and Playwright installed.
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'

const { chromium } = createRequire(import.meta.url)('playwright')
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })

try {
  const context = await browser.newContext({ viewport: { width: 320, height: 740 } })
  const page = await context.newPage()
  page.setDefaultTimeout(5000)
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  await page.context().route('https://**/*', route => route.abort())
  await page.goto(process.env.PREVIEW_URL ?? 'http://localhost:4173/')
  await page.locator('[data-status=offline]').waitFor({ state: 'attached' })
  await page.evaluate(() => document.fonts.ready)
  const focused = async locator => assert.ok(await locator.evaluate(el => el === document.activeElement))

  const scene = page.locator('.workbench canvas')
  const frame = () => scene.evaluate(canvas => canvas.toDataURL())
  await scene.waitFor()
  const start = await frame()
  await page.waitForFunction(previous => document.querySelector('.workbench canvas').toDataURL() !== previous, start)
  await page.getByRole('button', { name: 'Pause animation' }).click()
  const frozen = await frame()
  await page.waitForTimeout(350)
  assert.ok(frozen === await frame(), 'Pause must hold the current frame')
  await page.getByRole('button', { name: 'Play animation' }).click()
  await page.waitForFunction(previous => document.querySelector('.workbench canvas').toDataURL() !== previous, frozen)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.getByRole('button', { name: 'Play animation' }).waitFor()
  const still = await frame()
  await page.waitForTimeout(350)
  assert.ok(still === await frame(), 'Respect a change in motion preference')
  await page.emulateMedia({ reducedMotion: 'no-preference' })

  await page.getByLabel('Open menu').click()
  await page.locator('#mobile-menu a:focus').waitFor()
  await page.keyboard.press('Escape')
  await page.keyboard.press('Tab')
  await page.locator('#mobile-menu').waitFor({ state: 'detached' })
  await focused(page.locator('.intro .portrait'))

  const actors = page.locator('.apis-card-open')
  await actors.first().click()
  const tabs = page.locator('.apis-tabs')
  await tabs.waitFor()
  assert.ok(await tabs.evaluate(el => el.scrollWidth <= el.clientWidth), 'All language tabs fit')
  await page.keyboard.press('Escape')
  await page.locator('.apis-dialog-layer').waitFor({ state: 'detached' })
  await focused(actors.first())

  await page.setViewportSize({ width: 740, height: 360 })
  await actors.nth(8).click()
  await page.getByRole('dialog').waitFor()
  await page.setViewportSize({ width: 360, height: 740 })
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))))
  await page.keyboard.press('Escape')
  await page.locator('.apis-dialog-layer').waitFor({ state: 'detached' })
  await focused(actors.nth(8))

  await page.setViewportSize({ width: 921, height: 740 })
  await page.locator('.nav-links').waitFor()
  const links = page.locator('.nav-links a')
  assert.ok(await links.evaluateAll(nodes => nodes.length && nodes.every(el => el.offsetWidth >= 44 && el.offsetHeight >= 44)))
  const modal = page.locator('dialog[open]')
  for (const key of ['monitors', 'phone', 'server', 'books', 'window', 'tea', 'portrait']) {
    const button = page.locator('.workbench .' + key + ', .intro .' + key)
    await button.click()
    await modal.waitFor()
    assert.equal(await modal.getAttribute('data-panel'), key)
    if (key === 'phone') {
      await modal.getByRole('button', { name: 'Yes', exact: true }).click()
      await modal.locator('.night-results').click()
      await modal.getByRole('button', { name: 'Schedule Port Soleil' }).click()
      await modal.getByRole('button', { name: 'Save time' }).click()
      assert.match(await modal.locator('.night-party').innerText(), /Port Soleil/)
    } else if (key === 'window') {
      for (const [name, scene] of [['Midnight','dark'], ['Afternoon','light'], ['Morning','morning'], ['Sunset','sunset']]) {
        await modal.getByRole('button', { name }).click()
        assert.equal(await page.locator('html').getAttribute('data-scene'), scene)
      }
      await modal.getByRole('button', { name: 'Rain' }).click()
    } else if (key === 'server') {
      await modal.getByText('GCP Landing Zone', { exact: true }).click()
      await modal.locator('.proj-lz').waitFor()
    }
    await page.keyboard.press('Escape')
    await modal.waitFor({ state: 'detached' })
    await focused(button)
  }
  await page.keyboard.press('Control+k')
  const search = modal.locator('input')
  await focused(search)
  await search.fill('PowerShell')
  assert.equal(await modal.locator('.explorer-entry').count(), 1)
  await page.keyboard.press('Enter')
  await page.waitForURL('**/#project-adhealthcheck')
  await focused(page.locator('#project-adhealthcheck'))
  await page.locator('.nav-tools select').selectOption('ar')
  await page.reload()
  await page.locator('html[lang=ar][dir=rtl][data-scene=sunset]').waitFor()
  assert.equal(await page.evaluate(() => localStorage.getItem('portfolio-visits')), '1')
  const second = await page.context().newPage()
  await second.goto(page.url().split('#')[0])
  await second.locator('.site-footer small').waitFor()
  assert.equal(await second.evaluate(() => localStorage.getItem('portfolio-visits')), '2')
  await second.goto(new URL('/404.html', page.url()).href)
  assert.equal(await second.locator('html').getAttribute('lang'), 'ar')
  assert.equal(await second.locator('a').getAttribute('href'), '/')
  await second.close()
  for (const lang of ['ar', 'fr', 'en']) {
    await page.locator('.nav-tools select').selectOption(lang)
    for (const width of [320, 390, 921, 1440]) {
      await page.setViewportSize({ width, height: 840 })
      await page.evaluate(() => document.fonts.ready)
      assert.ok(await page.evaluate(() => document.body.scrollWidth <= innerWidth), lang + ' overflows at ' + width)
    }
  }
  const fan = page.locator('.proj-fan')
  await fan.scrollIntoViewIfNeeded()
  const dots = fan.locator('.proj-dot')
  assert.equal(await dots.count(), 9)
  for (const [index, shot] of ['cinema-home', 'signal-home', 'cinema-friends'].entries()) {
    await fan.locator('.proj-fan-groups button').nth(index).click()
    assert.equal(await dots.nth(index * 3).getAttribute('aria-pressed'), 'true')
    const path = '/previews/trackr/' + shot + '.webp'
    assert.equal(await fan.locator('.proj-fan-full').getAttribute('href'), path)
    assert.equal(await fan.locator('.proj-fan-caption').getAttribute('href'), path)
    await fan.locator('.proj-fan-full img[src$="' + shot + '.webp"]').evaluate(image => image.decode())
  }
  assert.deepEqual(errors, [])
  console.log('Desk, catalog, keyboard, language and visit count checks passed')
} finally {
  await browser.close()
}
