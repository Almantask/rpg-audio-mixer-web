import { useEffect, useMemo, useState, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ChevronDown, ChevronRight, Plus, X, Pause, Play, Upload } from 'lucide-react'
import { ScreenLandmark } from '@/components/layout/AppShell'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { BrushRing } from '@/components/grimoire/icons'
import { Landscape } from '@/components/grimoire/Landscape'
import { illustratePlace } from '@/components/grimoire/catalogue/illustrations'
import { lightOf } from '@/components/grimoire/lights'
import { cn } from '@/lib/utils'
import { Input } from '@/components/ui/input'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { useCampaignData } from '@/context/CampaignDataContext'
import { useToast } from '@/components/shared/ToastProvider'
import { audioPreview } from '@/lib/audioPreview'
import {
  isYoutubePlaylistUrl,
  resolveYoutubePlaylist,
  resolveYoutubeVideo,
} from '@/lib/youtubeResolve'
import type { SoundscapeCategory, SoundscapeTrack } from '@/types/library'

function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${mins}:${secs.toString().padStart(2, '0')}`
}

export function CategoryComposerPage() {
  const { categoryId } = useParams<{ categoryId: string }>()
  const navigate = useNavigate()
  const { showToast } = useToast()
  const {
    data,
    updateSoundscapeCategory,
    updateSoundscapeTrack,
    updateSoundscapeSlot,
  } = useCampaignData()

  const category = useMemo(() => {
    return data.soundscapeCategories.find((c) => c.id === categoryId)
  }, [data.soundscapeCategories, categoryId])

  // Intensity level expansions
  const [expandedLevels, setExpandedLevels] = useState<Record<string, boolean>>({
    I: true,
    II: false,
    III: false,
  })

  // Track Picker modal state
  const [pickerOpen, setPickerOpen] = useState(false)
  const [pickerLevel, setPickerLevel] = useState<'I' | 'II' | 'III' | null>(null)

  useEffect(() => {
    // If it's a new category (e.g. no levels defined or empty), Level I is expanded, II and III collapsed
    if (category && (!category.levels || (!category.levels.I.length && !category.levels.II.length && !category.levels.III.length))) {
      setExpandedLevels({ I: true, II: false, III: false })
    }
  }, [category])

  useEffect(() => {
    return () => {
      audioPreview.stop()
    }
  }, [])

  if (!category) {
    return (
      <ScreenLandmark screenName="Category Composer screen">
        <p className="text-muted">Category not found.</p>
        <Button variant="ghost" onClick={() => navigate('/library?tab=soundscapes')}>
          ← Back to Library
        </Button>
      </ScreenLandmark>
    )
  }

  const handleToggleLevel = (level: 'I' | 'II' | 'III') => {
    setExpandedLevels((prev) => ({
      ...prev,
      [level]: !prev[level],
    }))
  }

  const handleRemoveTrack = (level: 'I' | 'II' | 'III', trackId: string) => {
    const currentLevels = category.levels ?? { I: [], II: [], III: [] }
    const updatedLevelTracks = currentLevels[level].filter((id) => id !== trackId)
    const updatedLevels = {
      ...currentLevels,
      [level]: updatedLevelTracks,
    }
    updateSoundscapeCategory(category.id, { levels: updatedLevels })
  }

  const handleOpenPicker = (level: 'I' | 'II' | 'III') => {
    setPickerLevel(level)
    setPickerOpen(true)
  }

  const handleClosePicker = () => {
    setPickerOpen(false)
    setPickerLevel(null)
    audioPreview.stop()
  }

  const handleSave = () => {
    showToast('Composition saved')
  }

  const handleBackToLibrary = () => {
    navigate('/library?tab=soundscapes')
  }

  const levels = category.levels ?? { I: [], II: [], III: [] }
  const illustration = category.illustrationId ?? illustratePlace(category.name)

  return (
    <ScreenLandmark screenName="Category Composer screen">
      <div className="flex flex-col space-y-6">
        {/* Header navigation & title */}
        <div className="gm-composer-head">
          <div className="gm-chap gm-composer-art" data-light={lightOf(illustration)} data-int="III" aria-hidden="true">
            <Landscape illustration={illustration} />
          </div>
          <div className="relative min-w-0 flex-1">
            <button
              onClick={handleBackToLibrary}
              className="mb-2 flex cursor-pointer items-center gap-1 text-sm text-gold hover:underline"
            >
              ← Library
            </button>
            <h1 className="gm-title break-words font-serif text-[clamp(2.4rem,4.2vw,4.25rem)] font-semibold leading-none text-[#e6fff9]">{category.name}</h1>
            <p className="mt-2 text-sm text-parchment">Category Composer</p>
            <p className="text-sm text-muted">Assign tracks to intensity levels for this category.</p>
          </div>
          <Button
            type="button"
            className="relative h-12 shrink-0 self-start px-7 text-base sm:self-end"
            onClick={handleSave}
          >
            Save Composition
          </Button>
        </div>

        {/* Intensity Level Rows */}
        <div className="space-y-4">
          {(['I', 'II', 'III'] as const).map((level) => {
            const trackIds = levels[level] ?? []
            const isExpanded = expandedLevels[level]
            const trackCount = trackIds.length

            return (
              <Card key={level} className="gm-plain">
                <CardContent className="p-0">
                  {/* Collapsible level row header */}
                  <div
                    onClick={() => handleToggleLevel(level)}
                    className="gm-level"
                    data-sc-level-header={level}
                  >
                    <div className="flex items-center gap-3">
                      <span className="gm-level-mark" aria-hidden="true">
                        {level}
                      </span>
                      <span className="font-serif text-2xl font-semibold">Level {level}</span>
                      {isExpanded ? (
                        <ChevronDown className="h-5 w-5 text-gold" data-sc-level-chevron-down={level} />
                      ) : (
                        <ChevronRight className="h-5 w-5 text-gold" data-sc-level-chevron-right={level} />
                      )}
                    </div>
                    <span className="text-sm text-muted" data-sc-level-count={level}>
                      {trackCount} {trackCount === 1 ? 'track' : 'tracks'}
                    </span>
                  </div>

                  {/* Expanded Level details */}
                  {isExpanded && (
                    <div className="pb-4 pt-1 sm:pl-[60px]" data-sc-level-content={level}>
                      {/* Add Track Button */}
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => handleOpenPicker(level)}
                        className="gap-2"
                      >
                        <Plus className="h-4 w-4" />
                        Add track
                      </Button>

                      {/* Track list */}
                      {trackCount === 0 ? null : (
                        <div className="mt-2">
                          {trackIds.map((trackId) => {
                            const track = data.soundscapeTracks?.find((t) => t.id === trackId)
                            if (!track) return null

                            const isYt = track.type === 'youtube' || track.type === 'youtube-playlist'
                            const isOffline = track.isOfflineReady ?? false

                            return (
                              <div
                                key={track.id}
                                className="gm-line group flex items-center justify-between py-2.5"
                                data-sc-composer-track={track.name}
                              >
                                <div className="flex-1 min-w-0 pr-4">
                                  <div className="flex items-center flex-wrap gap-2">
                                    <p className="truncate font-serif text-lg font-semibold leading-tight">{track.name}</p>
                                    {isYt && (
                                      <span className="rounded-full bg-gold/15 px-2 text-xs font-semibold text-gold">
                                        YouTube
                                      </span>
                                    )}
                                    {track.type === 'youtube-playlist' && (
                                      <span className="rounded-full bg-violet/15 px-2 text-xs font-semibold text-violet">
                                        Playlist
                                      </span>
                                    )}
                                    {isYt && (
                                      <button
                                        type="button"
                                        onClick={() => updateSoundscapeTrack(track.id, { isOfflineReady: !isOffline })}
                                        className={`min-h-7 cursor-pointer rounded-full border px-2.5 text-xs font-semibold transition-colors ${
                                          isOffline
                                            ? "border-gold/50 text-gold"
                                            : "border-parchment/35 text-parchment hover:border-gold hover:text-gold"
                                        }`}
                                        data-toggle-offline-ready={track.name}
                                      >
                                        {isOffline ? "Offline Ready" : "Make Offline-Ready"}
                                      </button>
                                    )}
                                  </div>
                                  <p className="mt-0.5 text-sm text-muted">
                                    {isYt ? 'YouTube' : track.format} · {track.type === 'youtube-playlist' ? 'Playlist' : track.channels} · {formatDuration(track.durationSeconds)}
                                  </p>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => handleRemoveTrack(level, track.id)}
                                  className="gm-quiet grid h-10 w-10 shrink-0 place-items-center opacity-0 transition-opacity hover:text-red-400 focus-visible:opacity-100 group-hover:opacity-100 [@media(hover:none)]:opacity-100"
                                  aria-label={`Remove ${track.name}`}
                                >
                                  <X className="h-4 w-4" />
                                </button>
                              </div>
                            )
                          })}
                        </div>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>

      {/* Track Picker Modal */}
      {pickerLevel && (
        <TrackPickerModal
          open={pickerOpen}
          onClose={handleClosePicker}
          level={pickerLevel}
          category={category}
          onAddTracks={(tracks) => {
            const currentLevels = category.levels ?? { I: [], II: [], III: [] }
            const currentIds = currentLevels[pickerLevel] ?? []
            const newIds = tracks.map((t) => t.id)
            const updatedLevels = {
              ...currentLevels,
              [pickerLevel]: [...currentIds, ...newIds],
            }
            updateSoundscapeCategory(category.id, { levels: updatedLevels })
            // Keep active-scene intensity aligned with the level that received the new tracks
            // (Composer defaults to Level I; scene slots previously defaulted to II).
            for (const slot of data.sceneSoundscapeSlots.filter((s) => s.categoryId === category.id)) {
              if (slot.intensity !== pickerLevel) {
                updateSoundscapeSlot(slot.id, {
                  intensity: pickerLevel,
                  currentTrackId: undefined,
                })
              }
            }
            showToast(`${tracks.length} track${tracks.length === 1 ? '' : 's'} added`)
          }}
        />
      )}
    </ScreenLandmark>
  )
}

interface TrackPickerModalProps {
  open: boolean
  onClose: () => void
  level: 'I' | 'II' | 'III'
  category: SoundscapeCategory
  onAddTracks: (tracks: SoundscapeTrack[]) => void
}

function TrackPickerModal({ open, onClose, level, category, onAddTracks }: TrackPickerModalProps) {
  const { data, importSoundscapeTrack, importYoutubeTrack, e2e } = useCampaignData()
  const [search, setSearch] = useState('')
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({})
  const [previewTrackId, setPreviewTrackId] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [ytUrl, setYtUrl] = useState('')
  const [playlistPromptOpen, setPlaylistPromptOpen] = useState(false)
  const [pendingPlaylistUrl, setPendingPlaylistUrl] = useState('')

  const currentLevelTrackIds = useMemo(() => {
    return new Set(category.levels?.[level] ?? [])
  }, [category, level])

  // Filter soundscape tracks
  const availableTracks = useMemo(() => {
    const list = (data.soundscapeTracks ?? []).filter(
      (track) => !track.deletedAt && !currentLevelTrackIds.has(track.id)
    )

    if (search.trim()) {
      const q = search.trim().toLowerCase()
      return list.filter((track) => track.name.toLowerCase().includes(q))
    }

    return list
  }, [data.soundscapeTracks, currentLevelTrackIds, search])

  // Checkbox count
  const checkedCount = useMemo(() => {
    return Object.values(checkedIds).filter(Boolean).length
  }, [checkedIds])

  // Handle Play/Pause preview
  useEffect(() => {
    return audioPreview.subscribe((trackId, _trackName, isPlaying) => {
      setPreviewTrackId(isPlaying ? trackId : null)
    })
  }, [])

  const handleTogglePreview = (track: SoundscapeTrack, event: React.MouseEvent) => {
    event.stopPropagation()
    if (previewTrackId === track.id) {
      audioPreview.pause()
    } else {
      audioPreview.play(track.id, track.audioUrl, track.name)
    }
  }

  const handleToggleChecked = (trackId: string) => {
    setCheckedIds((prev) => ({
      ...prev,
      [trackId]: !prev[trackId],
    }))
  }

  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    const track = importSoundscapeTrack(file)
    // auto-check the newly imported track
    setCheckedIds((prev) => ({
      ...prev,
      [track.id]: true,
    }))
  }

  const handleImportYoutube = async () => {
    if (!ytUrl.trim()) return

    const url = ytUrl.trim()

    if (isYoutubePlaylistUrl(url)) {
      setPendingPlaylistUrl(url)
      setPlaylistPromptOpen(true)
    } else {
      const resolved = await resolveYoutubeVideo(url)
      const track = await importYoutubeTrack(
        resolved.name,
        url,
        false,
        undefined,
        resolved.youtubeId,
      )
      setCheckedIds((prev) => ({
        ...prev,
        [track.id]: true,
      }))
      setYtUrl('')
    }
  }

  const handleSelectPlaylistImport = async (choice: 'linked' | 'snapshot') => {
    const url = pendingPlaylistUrl
    setPlaylistPromptOpen(false)
    setPendingPlaylistUrl('')
    setYtUrl('')

    const resolved = await resolveYoutubePlaylist(url)

    if (choice === 'linked') {
      const track = await importYoutubeTrack(resolved.name, url, true, resolved.videos)
      setCheckedIds((prev) => ({
        ...prev,
        [track.id]: true,
      }))
    } else if (choice === 'snapshot') {
      const newChecked: Record<string, boolean> = { ...checkedIds }
      for (const item of resolved.videos) {
        const track = await importYoutubeTrack(
          item.name,
          `https://www.youtube.com/watch?v=${item.youtubeId}`,
          false,
          undefined,
          item.youtubeId,
        )
        newChecked[track.id] = true
      }
      setCheckedIds(newChecked)
    }
  }

  const handleAddSelected = () => {
    const selectedTracks = (data.soundscapeTracks ?? []).filter((t) => checkedIds[t.id])
    onAddTracks(selectedTracks)
    setCheckedIds({}) // clear selections after addition
  }

  return (
    <Dialog open={open} onOpenChange={(val) => !val && onClose()}>
      <DialogContent className="flex max-h-[85vh] max-w-2xl flex-col">
        <DialogHeader className="flex flex-row items-center justify-between">
          <div>
            <button
              onClick={onClose}
              className="mb-1 flex cursor-pointer items-center gap-1 text-sm text-gold hover:underline"
            >
              ← Category Composer
            </button>
            <DialogTitle>Add track</DialogTitle>
            <p className="mt-0.5 text-sm text-muted">Add tracks to Level {level}.</p>
          </div>
        </DialogHeader>

        {/* Action button (Import) */}
        <div className="mt-2 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-4">
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleImport}
              className="hidden"
              accept="audio/*"
            />
            <Button
              type="button"
              variant="outline"
              onClick={() => fileInputRef.current?.click()}
              className="gap-2"
            >
              <Upload className="h-4 w-4" />
              Import
            </Button>

            <Input
              placeholder="Search tracks…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="max-w-xs"
              data-picker-search
            />
          </div>

          <div className="flex items-center gap-2">
            <Input
              placeholder="Paste YouTube Video or Playlist URL…"
              value={ytUrl}
              onChange={(e) => setYtUrl(e.target.value)}
              data-youtube-url-input
              className="flex-1"
            />
            <Button
              type="button"
              variant="outline"
              onClick={handleImportYoutube}
              data-import-youtube-button
              className="shrink-0"
            >
              Import YouTube
            </Button>
          </div>
        </div>

        {/* Track Selection Grid */}
        <div className="flex-1 overflow-y-auto min-h-[250px] py-4">
          {e2e.fxLibraryState === 'loading' ? ( // Reuse fxLibraryState loading
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3" data-picker-loading>
              <div className="h-16 animate-pulse rounded-xl bg-white/5" />
              <div className="h-16 animate-pulse rounded-xl bg-white/5" />
            </div>
          ) : (data.soundscapeTracks ?? []).filter((t) => !t.deletedAt).length === 0 ? (
            <div className="py-12 text-center text-muted" data-picker-empty>
              <p className="text-sm">No tracks in library yet. Use the Import button to upload audio files.</p>
            </div>
          ) : availableTracks.length === 0 ? (
            <div className="py-12 text-center text-muted" data-picker-no-match>
              <p className="text-sm mb-2">No tracks match your filters</p>
              <Button type="button" variant="ghost" onClick={() => setSearch('')}>
                Clear Search
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-x-8 md:grid-cols-2" data-picker-grid>
              {availableTracks.map((track) => {
                const isChecked = Boolean(checkedIds[track.id])
                const isPreviewing = previewTrackId === track.id
                const isYtTrack = track.type === 'youtube' || track.type === 'youtube-playlist'

                return (
                  <div
                    key={track.id}
                    className={cn('gm-line flex select-none items-center gap-3 py-2', isPreviewing && 'is-playing')}
                    data-picker-track={track.name}
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onClick={(event) => event.stopPropagation()}
                      onChange={() => handleToggleChecked(track.id)}
                      aria-label={`Select ${track.name}`}
                      className="h-5 w-5 shrink-0"
                      data-picker-checkbox={track.name}
                    />

                    <button
                      type="button"
                      onClick={(event) => handleTogglePreview(track, event)}
                      className="flex min-w-0 flex-1 items-center justify-between gap-3 rounded-sm text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50"
                      aria-label={isPreviewing ? `Pause preview ${track.name}` : `Preview ${track.name}`}
                      aria-pressed={isPreviewing}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center flex-wrap gap-2">
                          <p className="truncate font-serif text-lg font-semibold leading-tight">{track.name}</p>
                          {isYtTrack && (
                            <span className="rounded-full bg-gold/15 px-2 text-xs font-semibold text-gold">
                              YouTube
                            </span>
                          )}
                          {track.type === 'youtube-playlist' && (
                            <span className="rounded-full bg-violet/15 px-2 text-xs font-semibold text-violet">
                              Playlist
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 text-sm text-muted">
                          {isYtTrack ? 'YouTube' : track.format} · {track.type === 'youtube-playlist' ? 'Playlist' : track.channels} · {formatDuration(track.durationSeconds)}
                        </p>
                      </div>

                      <span
                        className="gm-mark"
                        aria-hidden="true"
                      >
                        <BrushRing />
                        {isPreviewing ? <Pause /> : <Play />}
                      </span>
                    </button>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Footer Add Selected */}
        <div className="flex justify-end pt-4">
          <Button
            type="button"
            disabled={checkedCount === 0}
            onClick={handleAddSelected}
            className="min-w-[150px]"
            data-picker-commit
          >
            Add Selected ({checkedCount})
          </Button>
        </div>
      </DialogContent>
      {playlistPromptOpen && (
        <Dialog open={playlistPromptOpen} onOpenChange={setPlaylistPromptOpen}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Attach YouTube Playlist</DialogTitle>
            </DialogHeader>
            <p className="text-sm text-muted">
              How would you like to attach this YouTube playlist?
            </p>
            <div className="flex flex-col gap-2 mt-4">
              <Button
                type="button"
                onClick={() => handleSelectPlaylistImport('linked')}
                data-playlist-option-linked
              >
                Keep linked to YouTube (Live-linked)
              </Button>
              <Button
                type="button"
                onClick={() => handleSelectPlaylistImport('snapshot')}
                data-playlist-option-snapshot
                variant="outline"
              >
                Import current videos as items (One-time snapshot)
              </Button>
              <Button
                type="button"
                variant="ghost"
                onClick={() => {
                  setPlaylistPromptOpen(false)
                  setPendingPlaylistUrl('')
                }}
              >
                Cancel
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </Dialog>
  )
}
