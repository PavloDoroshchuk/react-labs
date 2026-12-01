import { useState } from 'react'

/**
 * Логіка «Показати ще» без розмітки.
 *
 * Використання:
 *   const { visibleItems, hiddenCount, showMore, collapse } = useShowMore(items, 4)
 *
 */
export function useShowMore(items, step = 3) {
  if (!Number.isInteger(step) || step < 1) {
    throw new RangeError('step must be a positive integer')
  }

  const [visibleCount, setVisibleCount] = useState(step)
  const boundedVisibleCount = Math.min(visibleCount, items.length)
  const visibleItems = items.slice(0, boundedVisibleCount)
  const hiddenCount = items.length - boundedVisibleCount
  const isExpanded = items.length > step && hiddenCount === 0
  const nextCount = Math.min(step, hiddenCount)

  function showMore() {
    if (hiddenCount === 0) {
      return
    }

    setVisibleCount((count) => Math.min(count + step, items.length))
  }

  function collapse() {
    setVisibleCount(step)
  }

  return {
    visibleItems,
    hiddenCount,
    isExpanded,
    nextCount,
    showMore,
    collapse,
  }
}
