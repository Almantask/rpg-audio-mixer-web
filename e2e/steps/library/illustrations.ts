import { expect, type Locator, type Page } from '@playwright/test'
import { createBdd } from 'playwright-bdd'
import { openLibraryFxTab } from '../shared/test-data'

const { When, Then } = createBdd()

/** "door slam" is saved as `door-slam`, or `door-slam-2` for a second drawing, plus `+accent`. */
const savedAs = (subject: string, accent?: string) =>
  new RegExp(`^${subject.replaceAll(' ', '-')}(-\\d+)?${accent ? `\\+${accent}` : ''}$`)

const fxIllustration = (page: Page, name: string) => page.locator(`[data-fx-card="${name}"] [data-illustration]`)
const composerScene = (page: Page) =>
  page.getByRole('region', { name: 'Category Composer screen' }).locator('[data-illustration]')

/** The card points at the right illustration, and its drawing has arrived. */
async function expectIllustration(illustration: Locator, saved: RegExp) {
  await expect(illustration).toHaveAttribute('data-illustration', saved)
  await expect(illustration.locator('.gm-ink, svg').first()).toBeAttached()
}

When('I reload the FX library', async ({ page }) => {
  await openLibraryFxTab(page)
  await page.reload()
})

Then('the {string} FX card shows the {string} illustration', async ({ page }, name: string, subject: string) => {
  await expectIllustration(fxIllustration(page, name), savedAs(subject))
})

Then(
  'the {string} FX card shows the {string} illustration with an {string} accent',
  async ({ page }, name: string, subject: string, accent: string) => {
    await expectIllustration(fxIllustration(page, name), savedAs(subject, accent))
  },
)

Then(
  'the {string} and {string} FX cards show different {string} illustrations',
  async ({ page }, first: string, second: string, subject: string) => {
    await expectIllustration(fxIllustration(page, first), savedAs(subject))
    await expectIllustration(fxIllustration(page, second), savedAs(subject))
    const shown = await fxIllustration(page, first).getAttribute('data-illustration')
    await expect(fxIllustration(page, second)).not.toHaveAttribute('data-illustration', shown ?? '')
  },
)

Then('the Soundscape Category Composer shows the {string} scene', async ({ page }, place: string) => {
  await expectIllustration(composerScene(page), savedAs(place))
})

Then(
  'the Soundscape Category Composer shows the {string} scene with {string}',
  async ({ page }, place: string, weather: string) => {
    await expectIllustration(composerScene(page), savedAs(place, weather))
  },
)
