import { useState } from 'react'
import { categories, products } from '../data/products.js'
import Categories from './Categories.jsx'
import ProductCard from './ProductCard.jsx'

function ProductSection() {
  const [selectedCategory, setSelectedCategory] = useState('all')

  const filteredProducts = products.filter((product) => {
    if (selectedCategory === 'all') {
      return true
    }

    if (selectedCategory === 'offers') {
      return product.isOffer
    }

    return product.category === selectedCategory
  })

  return (
    <section id="menu" aria-labelledby="menu-title">
      <div className="mb-8">
        <h2
          id="menu-title"
          className="text-3xl font-black tracking-tight sm:text-4xl"
        >
          Explore our menu
        </h2>
        <p className="mt-2 text-stone-600">
          Find your next Bunora favorite.
        </p>
      </div>

      <Categories
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      <p className="mt-6 text-sm text-stone-500">
        Showing {filteredProducts.length}{' '}
        {filteredProducts.length === 1 ? 'item' : 'items'}
      </p>

      <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}

export default ProductSection
