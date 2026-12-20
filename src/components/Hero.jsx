import { featuredOffer } from '../data/products.js'

function Hero() {
  return (
    <section aria-labelledby="hero-title" className="bg-red-950 text-white">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-12 md:grid-cols-2 md:gap-12 md:py-16 lg:px-10 lg:py-20">
        <div>
          <p className="inline-flex rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-200 sm:text-sm">
            Limited-time offer
          </p>

          <h1
            id="hero-title"
            className="mt-5 text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl"
          >
            {featuredOffer.name}
          </h1>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-white/80 sm:text-lg">
            {featuredOffer.description}
          </p>

          <div className="mt-7 flex items-baseline gap-4">
            <p className="text-3xl font-black sm:text-4xl">
              {featuredOffer.currency} {featuredOffer.price}
            </p>
            <p className="text-lg text-white/70">
              <span className="sr-only">Was </span>
              <span className="line-through">
                {featuredOffer.currency} {featuredOffer.originalPrice}
              </span>
            </p>
          </div>

          <a
            href="#menu"
            className="mt-8 inline-flex rounded-full bg-amber-300 px-7 py-3 font-bold text-stone-950 transition-colors hover:bg-amber-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Order now
          </a>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {featuredOffer.items.map(({ product }) => (
            <figure
              key={product.id}
              className="relative overflow-hidden rounded-3xl shadow-2xl"
            >
              <img
                src={product.image}
                alt={product.name}
                className="h-72 w-full object-cover object-center sm:h-96 lg:h-[28rem]"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-3 pb-3 pt-8 text-center text-xs font-bold text-white sm:px-4 sm:text-sm">
                {product.name}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Hero
