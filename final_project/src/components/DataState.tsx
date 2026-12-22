type DataStateProps = {
  status: 'loading' | 'error'
  error?: string
  onRetry: () => void
}

export function DataState({ status, error, onRetry }: DataStateProps) {
  if (status === 'loading') {
    return <p role="status">Завантаження...</p>
  }

  return (
    <div role="alert">
      <p>{error || 'Сталася помилка'}</p>
      <button type="button" onClick={onRetry}>
        Спробувати ще раз
      </button>
    </div>
  )
}
