import { expect, type Page } from '@playwright/test'
import { createBdd } from 'playwright-bdd'
import {
  buildCampaign,
  buildFxTrack,
  buildScene,
  buildSceneSoundscapeSlotWithOptions,
  buildSession,
  buildSessionSceneLink,
  buildSoundboardEntry,
  buildSoundscapeCategoryWithNamedTracks,
  campaignIdForName,
  mergeE2EData,
  sessionIdForLabel,
  tableRows,
} from './test-data'
import { listenToSpeakers } from './speakers'

const { Given, Step } = createBdd()

const SOUNDSCAPE_AUDIO = '/assets/audio/soundscapes'

/** Real tracks of a minute or more, each with its own file. */
const TRACKS_BY_SOUNDSCAPE: Record<string, Record<string, string>> = {
  Weather: {
    'Weather One': `${SOUNDSCAPE_AUDIO}/Boss/III/Storm Ritual.ogg`,
    'Weather Two': `${SOUNDSCAPE_AUDIO}/Boss/I/Thunder Grid Ritual.ogg`,
  },
  Interior: { 'Interior One': `${SOUNDSCAPE_AUDIO}/Boss/II/Arcane Chime Engine.ogg` },
  Birdsong: {
    'Birdsong One': `${SOUNDSCAPE_AUDIO}/Forest/I/Silver Birch Enchantment.ogg`,
    'Birdsong Two': `${SOUNDSCAPE_AUDIO}/Forest/II/Whispers of the Amber Fey.ogg`,
  },
  River: { 'River One': `${SOUNDSCAPE_AUDIO}/Mystery/III/Suspended Lanterns.ogg` },
}

function buildSoundscape(name: string) {
  const audio = TRACKS_BY_SOUNDSCAPE[name]
  const { category, tracks } = buildSoundscapeCategoryWithNamedTracks(name, { II: Object.keys(audio) })
  return { category, tracks: tracks.map((track) => ({ ...track, audioUrl: audio[track.name] })) }
}

export async function openSceneFromSession(page: Page, sceneName: string) {
  await page.locator(`[data-session-scene-body="${sceneName}"]`).click()
  await expect(page.locator(`[data-screen="Active Scene screen"][data-scene-name="${sceneName}"]`)).toBeVisible()
}

Given(
  '{string} of {string} has these scenes:',
  async ({ page }, sessionLabel: string, campaignName: string, dataTable) => {
    await listenToSpeakers(page)
    const campaign = buildCampaign(campaignName)
    const session = buildSession(campaign.id, Number(sessionLabel.replace('Session ', '')), 'Opening Night')
    const scenes = tableRows(dataTable).map(([name, soundscapes, effect]) => ({
      scene: buildScene(name),
      soundscapes: soundscapes.split(',').map((item) => buildSoundscape(item.trim())),
      effect: buildFxTrack(effect),
    }))
    await mergeE2EData(page, {
      campaigns: [campaign],
      sessions: [session],
      scenes: scenes.map(({ scene }) => scene),
      sessionSceneLinks: scenes.map(({ scene }) => buildSessionSceneLink(session.id, scene.id)),
      soundscapeCategories: scenes.flatMap(({ soundscapes }) => soundscapes.map(({ category }) => category)),
      soundscapeTracks: scenes.flatMap(({ soundscapes }) => soundscapes.flatMap(({ tracks }) => tracks)),
      sceneSoundscapeSlots: scenes.flatMap(({ scene, soundscapes }) =>
        soundscapes.map(({ category, tracks }, order) =>
          buildSceneSoundscapeSlotWithOptions(scene.id, category.id, order, {
            intensity: 'II',
            currentTrackId: tracks[0].id,
          }),
        ),
      ),
      fxTracks: scenes.map(({ effect }) => effect),
      sceneSoundboardEntries: scenes.map(({ scene, effect }) => buildSoundboardEntry(scene.id, effect.id, 0)),
    })
  },
)

Step(/^I open(?:ed)? "([^"]+)" from "(Session \d+)"$/, async ({ page }, sceneName: string, sessionLabel: string) => {
  const campaignId = campaignIdForName('Curse of Strahd')
  await page.goto(`/campaigns/${campaignId}/sessions/${sessionIdForLabel(sessionLabel)}/scenes`)
  await openSceneFromSession(page, sceneName)
})
