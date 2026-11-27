export default function AboutMeModal({ onClose }) {
  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <div className="about-modal" role="dialog" aria-modal="true" aria-labelledby="about-title" onClick={(event) => event.stopPropagation()}>
        <button className="modal-close" type="button" onClick={onClose} aria-label="Close about me">
          ×
        </button>
        <p className="eyebrow">About me</p>
        <h2 id="about-title">A little more about me</h2>
        <div className="about-content">
          <p>
            I'm currently 18 years old. I like working out and programming. I also LOVE playing League of Legends, it's my favourite game. I'm from Argentina, Buenos Aires.
          </p>
          <p className="about-placeholder">Add your hobbies, favorite games, music, sports, or anything else you want to share here.</p>
        </div>
      </div>
    </div>
  )
}
