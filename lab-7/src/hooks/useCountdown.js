import { useEffect, useRef, useState } from 'react'

/**
 * Зворотний відлік від `totalSeconds` до нуля, по секунді.
 *
 * Використання:
 *   const { secondsLeft, isRunning, start, pause, reset } = useCountdown(180)
 *
 */
export function useCountdown(totalSeconds) {
  const [secondsLeft, setSecondsLeft] = useState(totalSeconds)
  const [isRunning, setIsRunning] = useState(false)
  const secondsLeftRef = useRef(totalSeconds)

  useEffect(() => {
    if (!isRunning) {
      return
    }

    const intervalId = setInterval(() => {
      if (secondsLeftRef.current === 0) {
        return
      }

      const nextSecondsLeft = secondsLeftRef.current - 1
      secondsLeftRef.current = nextSecondsLeft
      setSecondsLeft(nextSecondsLeft)

      if (nextSecondsLeft === 0) {
        setIsRunning(false)
      }
    }, 1000)

    return () => clearInterval(intervalId)
  }, [isRunning])

  function start() {
    if (secondsLeftRef.current > 0) {
      setIsRunning(true)
    }
  }

  function pause() {
    setIsRunning(false)
  }

  function reset() {
    setIsRunning(false)
    secondsLeftRef.current = totalSeconds
    setSecondsLeft(totalSeconds)
  }

  return { secondsLeft, isRunning, start, pause, reset }
}
