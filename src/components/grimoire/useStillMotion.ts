import { useCallback, useLayoutEffect, useState } from 'react'

const STORAGE_KEY = 'arcanum-still-motion'

/** Lets people stop the ambient movement, whatever their system setting is. */
export function useStillMotion() {
  const [still, setStill] = useState(() => localStorage.getItem(STORAGE_KEY) === 'true')

  useLayoutEffect(() => {
    document.documentElement.classList.toggle('gm-still', still)
  }, [still])

  const toggleStill = useCallback(() => {
    setStill((current) => {
      localStorage.setItem(STORAGE_KEY, String(!current))
      return !current
    })
  }, [])

  return { still, toggleStill }
}
