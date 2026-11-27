import Project from './Project'

export default function ProjectsModal({ onClose, projects }) {
  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <div className="projects-modal" role="dialog" aria-modal="true" aria-labelledby="projects-title" onClick={(event) => event.stopPropagation()}>
        <button className="modal-close" type="button" onClick={onClose} aria-label="Cerrar proyectos">
          ×
        </button>
        <p className="eyebrow">Proyectos</p>
        <h2 id="projects-title">Mis proyectos</h2>
        <div className="projects-list">
          {projects.map((project) => (
            <Project key={project.title} {...project} />
          ))}
        </div>
      </div>
    </div>
  )
}
