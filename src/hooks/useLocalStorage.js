import { useEffect, useState } from "react"

function readLocalStorage(key, initialValue) {
  try {
    const saved = window.localStorage.getItem(key)
    return saved !== null ? JSON.parse(saved) : initialValue
  } catch (error) {
    console.error(`Could not read localStorage key "${key}".`, error)
    return initialValue
  }
}

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() =>
    readLocalStorage(key, initialValue)
  )

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch (error) {
      console.error(`Could not save localStorage key "${key}".`, error)
    }
  }, [key, value])

  return [value, setValue]
}
