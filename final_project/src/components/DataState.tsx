type DataStateProps = {
  status: 'loading' | 'error'
  error?: string
  onRetry: () => void
}

export function DataState({ status, error, onRetry }: DataStateProps) {
  if (status === 'loading') {
    return (
      <p className="state-panel state-panel-loading" role="status">
        Завантаження
      </p>
    )
  }

  return (
    <div className="state-panel state-panel-error" role="alert">
      <p>{error || 'Сталася помилка'}</p>
      <button type="button" onClick={onRetry}>
        Спробувати ще раз
      </button>
    </div>
  )
}
