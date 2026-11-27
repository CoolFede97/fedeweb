import ActionButton from './ActionButton'

export default function StorySection({
  id,
  title,
  text,
  side = 'left',
  video,
  image = '/ruso.jpg',
  fit = 'contain',
  button,
}) {
  return (
    <section className={`story-section story-section--${side}`} id={id}>
      {video ? (
        <video className={`section-background section-background--${fit}`} autoPlay loop muted playsInline aria-hidden="true">
          <source src="/rusovideo.mp4" type="video/mp4" />
        </video>
      ) : (
        <img className={`section-background section-background--${fit}`} src={image} alt="" />
      )}
      <div className="section-overlay" />
      <div className="story-card">
        <h2>{title}</h2>
        <p>{text}</p>
        {button && <ActionButton href={button.href}>{button.label}</ActionButton>}
      </div>
    </section>
  )
}
