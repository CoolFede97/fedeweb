export default function Project({ image = '/ruso.jpg', title, description, technologies = [], href }) {
  return (
    <a className="project-card" href={href} target="_blank" rel="noreferrer">
      <img className="project-image" src={image} alt="" />
      <div className="project-content">
        <h3>{title}</h3>
        <small>{technologies.join(' · ')}</small>
        <p>{description}</p>
      </div>
    </a>
  )
}
