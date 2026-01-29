function Rating({ value, onChange }) {
  return (
    <div className="rating">
      {[1, 2, 3, 4, 5].map((n) => (
        <span
          key={n}
          className={n <= value ? 'star on' : 'star'}
          onClick={() => onChange(n === value ? 0 : n)}
        >
          ★
        </span>
      ))}
    </div>
  )
}

export default Rating
