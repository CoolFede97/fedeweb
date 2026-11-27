import ActionButton from './ActionButton'

export default function Hero({ onProjectsClick, onAboutClick }) {
  return (
    <section className="hero-section" id="inicio">
      <img className="hero-image" src="/heroBackground.jpeg" alt="Imagen de presentación" />
      <div className="hero-overlay" />
      <nav className="main-navigation" aria-label="Navegación principal">
        <ActionButton href="#historia">My story</ActionButton>
        <ActionButton onClick={onProjectsClick}>Projects</ActionButton>
        <ActionButton onClick={onAboutClick}>About me</ActionButton>
        <ActionButton href="#contacto">Contact</ActionButton>
      </nav>
      <div className="hero-content">
        <p className="eyebrow">Personal portfolio</p>
        <h1>Federico Ugarte</h1>
        <p>A cool guy</p>
      </div>
    </section>
  )
}
