import { useShowMore } from '../hooks/useShowMore.js'

export default function ShowMore({ items, step = 3, children }) {
  const { visibleItems, isExpanded, nextCount, showMore, collapse } =
    useShowMore(items, step)

  return (
    <>
      {children(visibleItems)}
      {nextCount > 0 || isExpanded ? (
        <button
          type="button"
          className="show-more"
          onClick={isExpanded ? collapse : showMore}
        >
          {isExpanded ? 'Згорнути' : `Показати ще ${nextCount}`}
        </button>
      ) : null}
    </>
  )
}
