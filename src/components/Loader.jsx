const NAME = 'ABHISHEK'

export default function Loader({ hidden }) {
  return (
    <div className={`loader${hidden ? ' hidden' : ''}`} id="loader">
      <div className="loader-inner">
        <div className="loader-rings">
          <div className="loader-ring"></div>
          <div className="loader-ring"></div>
          <div className="loader-ring"></div>
          <span className="loader-initials">AT</span>
        </div>

        <div className="loader-name" aria-label="Abhishek">
          {NAME.split('').map((ch, i) => (
            <span key={i} className="loader-letter" style={{ animationDelay: `${0.15 + i * 0.08}s` }}>{ch}</span>
          ))}
        </div>

        <div className="loader-bar"><span className="loader-bar-fill"></span></div>
      </div>
    </div>
  )
}
