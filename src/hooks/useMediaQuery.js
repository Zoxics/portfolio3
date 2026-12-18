import { useSyncExternalStore } from 'react'

// Live boolean for a CSS media query. Reads synchronously on first render,
// so there is no flash of the wrong value.
export function useMediaQuery(query) {
  return useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia(query)
      mq.addEventListener('change', onChange)
      return () => mq.removeEventListener('change', onChange)
    },
    () => window.matchMedia(query).matches,
  )
}
