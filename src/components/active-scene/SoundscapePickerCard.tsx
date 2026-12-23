import { useEffect, useState } from 'react'
import type { SoundscapeCategory } from '@/types/library'
import { audioPreview } from '@/lib/audioPreview'
import { getCategoryLayerCount } from '@/lib/soundscapeStorage'
import { cn } from '@/lib/utils'
import { Card, CardContent } from '@/components/ui/card'
import { Landscape } from '@/components/grimoire/Landscape'
import { placeFor } from '@/components/grimoire/placeFor'

interface SoundscapePickerCardProps {
  category: SoundscapeCategory
  checked?: boolean
  onCheck?: (checked: boolean) => void
  onPreview?: () => void
}

export function SoundscapePickerCard({
  category,
  checked = false,
  onCheck,
  onPreview,
}: SoundscapePickerCardProps) {
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    return audioPreview.subscribe((trackId, _trackName, isPlaying) => {
      setPlaying(Boolean(trackId?.startsWith(`sc-${category.id}`)) && isPlaying)
    })
  }, [category.id])

  const layerCount = getCategoryLayerCount(category)

  const handleCheckboxClick = (event: React.MouseEvent) => {
    event.stopPropagation()
    onCheck?.(!checked)
  }

  return (
    <Card
      data-sc-picker-item={category.name}
      className={cn('gm-plain gm-pick', checked && 'is-chosen')}
    >
      <CardContent className="p-0">
        <button
          type="button"
          className="w-full text-left"
          data-sc-picker-body={category.name}
          onClick={onPreview}
        >
          <div
            className="gm-chap gm-shot"
            data-place={placeFor(category.name)}
            data-int="II"
            data-playing={playing}
          >
            <Landscape place={placeFor(category.name)} viewBox="60 0 440 230" />
            <span className="sr-only" data-sc-picker-preview-state={category.name} data-state={playing ? 'playing' : 'idle'}>
              {playing ? '● PLAYING' : '♪'}
            </span>
          </div>
          <p className="font-serif text-xl font-semibold leading-tight">{category.name}</p>
          <p className="text-sm text-muted">{category.trackCount} tracks</p>
          <p className="text-sm text-muted">{layerCount} layers</p>
        </button>

        <label className="flex min-h-9 cursor-pointer items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={checked}
            onChange={() => onCheck?.(!checked)}
            onClick={handleCheckboxClick}
            data-sc-picker-check={category.id}
            aria-label={`Select ${category.name}`}
          />
          Select
        </label>
      </CardContent>
    </Card>
  )
}

export function SoundscapePickerCardSkeleton() {
  return <div className="h-48 animate-pulse rounded-md bg-white/5" />
}
