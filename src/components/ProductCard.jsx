function ProductCard({ product }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
      <div className="relative">
        <img
          src={product.image}
          alt={product.name}
          className="aspect-[4/3] w-full object-cover"
        />
        {product.isOffer && (
          <span className="absolute left-3 top-3 rounded-full bg-red-700 px-3 py-1 text-xs font-bold text-white shadow">
            Special Offer
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold text-stone-900">{product.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-stone-600">
          {product.description}
        </p>

        <div className="mt-5 flex items-baseline gap-3">
          <p className="font-bold text-stone-900">
            {product.currency} {product.price}
          </p>
          {product.originalPrice !== null && (
            <p className="text-sm text-stone-500">
              <span className="sr-only">Was </span>
              <span className="line-through">
                {product.currency} {product.originalPrice}
              </span>
            </p>
          )}
        </div>

        <button
          type="button"
          disabled
          aria-label={`Add ${product.name} to cart`}
          className="mt-4 w-full cursor-not-allowed rounded-full bg-stone-300 px-4 py-2.5 text-sm font-bold text-stone-600"
        >
          Add to Cart
        </button>
      </div>
    </article>
  )
}

export default ProductCard
