import './EmptyResults.css'

type EmptyResultsProps = {
  onReset: () => void
}

function EmptyResults({ onReset }: EmptyResultsProps) {
  return (
    <div className="empty">
      <h2 className="empty__title">Ничего не найдено</h2>
      <p className="empty__text">Попробуйте изменить запрос или убрать часть фильтров.</p>
      <button type="button" className="empty__button" onClick={onReset}>
        Сбросить фильтры
      </button>
    </div>
  )
}

export default EmptyResults