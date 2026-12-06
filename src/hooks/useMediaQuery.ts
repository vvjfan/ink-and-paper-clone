import { useCallback, useSyncExternalStore } from 'react'

export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      if (
        typeof window === 'undefined' ||
        typeof window.matchMedia !== 'function'
      ) {
        return () => {}
      }

      const mediaQueryList = window.matchMedia(query)
      if (typeof mediaQueryList.addEventListener === 'function') {
        mediaQueryList.addEventListener('change', onStoreChange)
        return () => mediaQueryList.removeEventListener('change', onStoreChange)
      }

      mediaQueryList.addListener(onStoreChange)
      return () => mediaQueryList.removeListener(onStoreChange)
    },
    [query],
  )

  const getSnapshot = () => {
    if (
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function'
    ) {
      return window.matchMedia(query).matches
    }
    return false
  }

  return useSyncExternalStore(subscribe, getSnapshot, () => false)
}
