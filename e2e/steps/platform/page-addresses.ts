import { expect } from '@playwright/test'
import { createBdd } from 'playwright-bdd'
import { campaignIdForName, categoryIdForName, sceneIdForName, sessionIdForLabel } from '../shared/test-data'

const { When, Then, Step } = createBdd()

const addressOf = (pattern: string) =>
  pattern
    .replace(':campaign', campaignIdForName('Curse of Strahd'))
    .replace(':session', sessionIdForLabel('Session 1'))
    .replace(':scene', sceneIdForName('Tavern'))
    .replace(':category', categoryIdForName('Weather'))

Step(/^I (?:go|went) to (\/\S*)$/, async ({ page }, pattern: string) => {
  await page.goto(addressOf(pattern))
})

When('I switch to the Soundboard tab and refresh the page', async ({ page }) => {
  await page.locator('[data-active-scene-tab="Soundboard"]').click()
  await page.reload()
})

Then('the {string} is open', async ({ page }, screen: string) => {
  await expect(page.locator('[data-screen]')).toHaveAttribute('data-screen', screen)
})

Then(/^the address is (\/\S*)$/, async ({ page }, pattern: string) => {
  await expect(page).toHaveURL(addressOf(pattern))
})

Then('the Soundboard tab is still open', async ({ page }) => {
  await expect(page.locator('[data-active-scene-tab="Soundboard"]')).toHaveAttribute('aria-selected', 'true')
})
