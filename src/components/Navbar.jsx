function Navbar() {
  return (
    <header className="border-b border-stone-200 bg-white">
      <nav
        aria-label="Main navigation"
        className="mx-auto grid max-w-7xl grid-cols-3 items-center px-6 py-5"
      >
        <a
          href="#menu"
          className="justify-self-start text-sm font-bold uppercase tracking-wide text-stone-700 transition-colors hover:text-red-700"
        >
          Menu
        </a>

        <a
          href="#menu"
          aria-label="Bunora home"
          className="justify-self-center text-2xl font-black tracking-[0.16em] text-red-700"
        >
          BUNORA
        </a>

        <a
          href="#locations"
          className="justify-self-end text-sm font-bold uppercase tracking-wide text-stone-700 transition-colors hover:text-red-700"
        >
          Locations
        </a>
      </nav>
    </header>
  )
}

export default Navbar
