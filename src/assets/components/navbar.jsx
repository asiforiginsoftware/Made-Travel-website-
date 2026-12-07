function Icon({ name, size = 18 }) {
  const paths = {
    home: <><path d="m3 10 9-7 9 7" /><path d="M5 9v11h14V9M9 20v-6h6v6" /></>,
    heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M16 3v4M8 3v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01" /></>,
    chat: <><path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z" /><path d="M8 12h.01M12 12h.01M16 12h.01" /></>,
    wallet: <><rect x="3" y="5" width="18" height="15" rx="3" /><path d="M3 9h18M16 14h.01M7 5V3h10v2" /></>,
    settings: <><circle cx="12" cy="12" r="3" /><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.7a8 8 0 0 1-1.5.9l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.5-.9l-1.7.7-1.4-2.4 1.4-1.1a8 8 0 0 1 0-1.8l-1.4-1.1 1.4-2.4 1.7.7a8 8 0 0 1 1.5-.9l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.5.9l1.7-.7 1.4 2.4-1.4 1.1a8 8 0 0 1 0 1.8Z" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    arrow: <><path d="M5 12h14M13 6l6 6-6 6" /></>,
    star: <path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z" />,
    pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    plane: <><path d="m22 2-7 20-4-9-9-4Z" /><path d="M22 2 11 13" /></>,
    menu: <><path d="M4 6h16M4 12h16M4 18h16" /></>,
  }

  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  )
}

function Navbar({ active, onNavigate, onBook }) {
  const links = [
    ['home', 'Overview'],
    ['heart', 'Saved trips'],
    ['calendar', 'My calendar'],
    ['chat', 'Messages'],
    ['wallet', 'Payments'],
    ['settings', 'Settings'],
  ]

  return (
    <aside className="sidebar">
      <a className="side-logo" href="#overview" aria-label="Roam home">w<span>.</span></a>
      <nav className="side-nav" aria-label="Main navigation">
        {links.map(([icon, label]) => (
          <button
            key={label}
            type="button"
            className={`nav-icon ${active === label ? 'is-active' : ''}`}
            onClick={() => onNavigate(label)}
            aria-label={label}
            aria-current={active === label ? 'page' : undefined}
            title={label}
          >
            <Icon name={icon} size={19} />
          </button>
        ))}
      </nav>
      <div className="sidebar-promo">
        <div className="promo-scene" aria-hidden="true">
          <div className="sun" />
          <div className="mountain mountain-back" />
          <div className="mountain mountain-front" />
          <div className="sea sea-back" />
          <div className="sea sea-front" />
          <div className="palm palm-one">♧</div>
          <div className="palm palm-two">♧</div>
          <div className="beach-chair"><i /><b /></div>
        </div>
        <div className="promo-copy">
          <p className="eyebrow">YOUR NEXT CHAPTER</p>
          <h2>Travel like<br />a pro.</h2>
          <p>Thoughtful trips, made just for you.</p>
          <div className="promo-price"><span>From</span><strong>$1,246</strong></div>
          <button className="promo-button" type="button" onClick={onBook}>Book a trip <Icon name="arrow" size={15} /></button>
        </div>
      </div>
    </aside>
  )
}

export { Icon }
export default Navbar