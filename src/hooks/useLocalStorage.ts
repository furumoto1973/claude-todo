import { useState, useEffect } from 'react'
import { loadFromStorage, saveToStorage } from '../utils/storage'

export function useLocalStorage<T>(key: string, defaultValue: T): [T, React.Dispatch<React.SetStateAction<T>>] {
  const [value, setValue] = useState<T>(() => loadFromStorage(key, defaultValue))

  useEffect(() => {
    saveToStorage(key, value)
  }, [key, value])

  return [value, setValue]
}
