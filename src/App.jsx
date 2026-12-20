import Hero from './components/Hero.jsx'
import Navbar from './components/Navbar.jsx'
import ProductSection from './components/ProductSection.jsx'

function App() {
  return (
    <div className="min-h-screen bg-white text-stone-900">
      <Navbar />
      <Hero />

      <main className="mx-auto w-full max-w-7xl px-6 py-16">
        <ProductSection />
        <section
          id="locations"
          className="mt-24 border-t border-stone-200 pt-10 text-center"
        >
          <h2 className="text-xl font-bold">Locations</h2>
          <p className="mt-2 text-stone-600">
            Location details will be added in a later stage.
          </p>
        </section>
      </main>
    </div>
  )
}

export default App
