import './HomePage.css'

export function HomePage() {
  return (
    <main className="home-page">
      <section className="home-hero" aria-labelledby="home-title">
        <p className="home-kicker">Personal site</p>
        <h1 id="home-title">Build your next portfolio from here.</h1>
        <p className="home-intro">
          A clean React, Vite, and TypeScript starting point with the generated
          demo removed and a project structure ready for real content.
        </p>
      </section>
    </main>
  )
}
