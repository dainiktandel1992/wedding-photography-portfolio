export default function CategoryFilter({ categories, active, onChange }) {
  return (
    <div className="category-filter" role="group" aria-label="Filter portfolio by category">
      {categories.map(category => (
        <button key={category} className={active === category ? 'filter-btn active' : 'filter-btn'} onClick={() => onChange(category)}>
          {category}
        </button>
      ))}
    </div>
  )
}
