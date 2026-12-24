import { expect, type Page } from '@playwright/test'
import { createBdd } from 'playwright-bdd'
import { openSceneFromSession } from '../shared/campaign-scenes'
import {
  expectEffectHeard,
  expectFadedOut,
  expectSoundscapesHeard,
  expectSpeakersSilent,
  expectSteadySoundscapes,
} from '../shared/speakers'
import { getPlayingTracks, isTrackPlaying } from '../shared/test-data'

const { Given, When, Then, Step } = createBdd()

const PLAY_OR_STOP_SCENE = '[data-play-scene], [data-stop-scene]'
const playOrPause = (soundscape: string) =>
  `[data-soundscape-play="${soundscape}"], [data-soundscape-pause="${soundscape}"]`

/** Taps whatever is at that spot, a few frames apart, without waiting for the app to settle. */
async function tapQuickly(page: Page, selectors: string[]) {
  await page.evaluate(async (targets) => {
    const nextFrame = () => new Promise((resolve) => requestAnimationFrame(resolve))
    for (const target of targets) {
      document.querySelector<HTMLElement>(target)!.click()
      for (let frame = 0; frame < 4; frame += 1) {
        await nextFrame()
      }
    }
  }, selectors)
}

async function playOpenScene(page: Page) {
  await page.locator('[data-play-scene]').click()
  await expect(page.locator('[data-stop-scene]')).toBeVisible()
  await expectSoundscapesHeard(page)
}

/** Every step stays inside the campaign: up to its sessions, then down to the scene. */
async function openSceneThroughCampaign(page: Page, sceneName: string) {
  await page.locator('[data-session-body="Session 1"]').click()
  await openSceneFromSession(page, sceneName)
}

const tapSidebar = (page: Page, item: string) =>
  page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: item, exact: true }).click()

Given('{string} from {string} is playing', async ({ page }, sceneName: string) => {
  await page.goto('/campaigns/campaign-curse-of-strahd/sessions')
  await openSceneThroughCampaign(page, sceneName)
  await playOpenScene(page)
})

Given('{string} is playing, opened from the Scenes menu', async ({ page }, sceneName: string) => {
  await page.goto('/scenes')
  await page.locator(`[data-scene-body="${sceneName}"]`).click()
  await playOpenScene(page)
})

Given('the {string} soundscape is playing', async ({ page }, soundscape: string) => {
  await page.locator(`[data-soundscape-play="${soundscape}"]`).click()
  await expectSoundscapesHeard(page)
})

When(
  'I tap play and pause on {string} {int} times in quick succession',
  async ({ page }, soundscape: string, times: number) => {
    await tapQuickly(page, Array<string>(times).fill(playOrPause(soundscape)))
  },
)

When('I tap Play Scene and Stop Scene {int} times in quick succession', async ({ page }, times: number) => {
  await tapQuickly(page, Array<string>(times).fill(PLAY_OR_STOP_SCENE))
})

When('I tap "Stop Scene" and "Play Scene" straight after each other', async ({ page }) => {
  await tapQuickly(page, ['[data-stop-scene]', '[data-play-scene]'])
})

When('I roll a random track on {string}', async ({ page }, soundscape: string) => {
  await page.locator(`[data-soundscape-d20="${soundscape}"]`).click()
})

When('I roll a random track on {string} and pause it straight away', async ({ page }, soundscape: string) => {
  await tapQuickly(page, [`[data-soundscape-d20="${soundscape}"]`, playOrPause(soundscape)])
})

Step(/^I switch(?:ed)? to "([^"]+)" within the campaign$/, async ({ page }, sceneName: string) => {
  await page.locator('[data-active-scene-breadcrumb] a').click()
  await openSceneThroughCampaign(page, sceneName)
})

When('I play the {string} effect', async ({ page }, effect: string) => {
  await page.locator('[data-active-scene-tab="Soundboard"]').click()
  await page.getByRole('button', { name: `Play ${effect}`, exact: true }).click()
})

When(/^I open (Home|Campaigns|Scenes|Library|Credits|Trash) from the sidebar$/, async ({ page }, menu: string) => {
  await tapSidebar(page, menu)
})

When('I tap "Play Scene" and open Home straight away', async ({ page }) => {
  // Hold the audio back until Home is open, so the scene is certain to still be loading.
  let release = () => {}
  const homeIsOpen = new Promise<void>((resolve) => (release = resolve))
  let held = 0
  await page.route('**/assets/audio/soundscapes/**', async (route) => {
    held += 1
    await homeIsOpen
    await route.continue()
  })
  await page.locator('[data-play-scene]').click()
  await expect.poll(() => held).toBeGreaterThan(0)
  await tapSidebar(page, 'Home')
  await expect(page.locator('[data-screen="Home screen"]')).toBeVisible()
  const loaded = page.waitForResponse('**/assets/audio/soundscapes/**')
  release()
  await (await loaded).finished()
})

When('I go back to {string}', async ({ page }, sceneName: string) => {
  await tapSidebar(page, 'Campaigns')
  await page.locator('[data-campaign-cta="Curse of Strahd"]').click()
  await openSceneThroughCampaign(page, sceneName)
})

Then('the {string} soundscape is paused', async ({ page }, soundscape: string) => {
  await expect(page.locator(`[data-soundscape-playback-state="${soundscape}"]`)).toHaveAttribute('data-state', 'paused')
})

Then('every soundscape in the scene is idle', async ({ page }) => {
  const states = page.locator('[data-soundscape-playback-state]')
  await expect(states).toHaveCount(2)
  await expect(page.locator('[data-soundscape-playback-state][data-state="idle"]')).toHaveCount(2)
})

Then('the speakers are silent', async ({ page }) => {
  await expectSpeakersSilent(page)
})

Then('only 1 soundscape track comes out of the speakers', async ({ page }) => {
  await expectSteadySoundscapes(page, 1)
})

Then('{string} and {string} keep playing', async ({ page }, first: string, second: string) => {
  await expectSteadySoundscapes(page, 2)
  const names = (await getPlayingTracks(page)).filter((track) => track.source === 'soundscape')
  expect(names.map((track) => track.categoryName).sort()).toEqual([first, second].sort())
})

Then('the "Tavern" soundscapes have faded out', async ({ page }) => {
  const names = (await getPlayingTracks(page)).map((track) => track.categoryName)
  expect(names).not.toContain('Weather')
  expect(names).not.toContain('Interior')
})

Then('{string} is heard', async ({ page }, effect: string) => {
  await expect.poll(() => isTrackPlaying(page, effect)).toBe(true)
  await expectEffectHeard(page)
})

Then('the sound fades out instead of cutting off', async ({ page }) => {
  await expectFadedOut(page)
})
