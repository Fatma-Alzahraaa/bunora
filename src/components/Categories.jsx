function Categories({ categories, selectedCategory, onSelectCategory }) {
  return (
    <nav
      aria-label="Product categories"
      className="flex gap-2 overflow-x-auto pb-2"
    >
      {categories.map((category) => {
        const isSelected = selectedCategory === category.id

        return (
          <button
            key={category.id}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onSelectCategory(category.id)}
            className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700 ${
              isSelected
                ? 'bg-red-700 text-white'
                : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
            }`}
          >
            {category.label}
          </button>
        )
      })}
    </nav>
  )
}

export default Categories
