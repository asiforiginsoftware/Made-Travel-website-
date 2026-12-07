import { useState } from 'react'
import './App.css'

const photos = {
  bali: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=900&q=85',
  bridge: 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=700&q=85',
  ubud: 'https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?auto=format&fit=crop&w=700&q=85',
  mountains: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=700&q=85',
  paris: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=700&q=85',
}

function Icon({ name, size = 18 }) {
  const paths = {
    home: <><path d="m3 10 9-7 9 7" /><path d="M5 9v11h14V9M9 20v-6h6v6" /></>,
    heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M16 3v4M8 3v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01" /></>,
    chat: <><path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z" /><path d="M8 12h.01M12 12h.01M16 12h.01" /></>,
    wallet: <><rect x="3" y="5" width="18" height="15" rx="3" /><path d="M3 9h18M16 14h.01M7 5V3h10v2" /></>,
    settings: <><circle cx="12" cy="12" r="3" /><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.7a8 8 0 0 1-1.5.9l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.5-.9l-1.7.7-1.4-2.4 1.4-1.1a8 8 0 0 1 0-1.8l-1.4-1.1 1.4-2.4 1.7.7a8 8 0 0 1 1.5-.9l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.5.9l1.7-.7 1.4 2.4-1.4 1.1a8 8 0 0 1 0 1.8Z" /></>,
    pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    arrow: <><path d="M5 12h14M13 6l6 6-6 6" /></>,
    star: <path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z" />,
    plane: <><path d="m22 2-7 20-4-9-9-4Z" /><path d="M22 2 11 13" /></>,
    menu: <><path d="M4 6h16M4 12h16M4 18h16" /></>,
  }

  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  )
}

const destinations = [
  { title: 'Sita Gunung Suspension Bridge', location: 'Gede Pangrango Village, Sukabumi', rating: '4.8', image: photos.bridge },
  { title: 'Geopark Ciletuh', location: 'Ciemas Village, Sukabumi', rating: '4.6', image: photos.ubud },
]

const trips = [
  { title: 'The Quiet Side of Bali', place: 'Bali, Indonesia', date: '14 Feb 2025 – 18 Feb 2025', image: photos.bali, color: 'mint' },
  { title: 'Land Above the Clouds', place: 'Mount Bromo, East Java', date: '25 Sep 2025 – 27 Sep 2025', image: photos.mountains, color: 'lavender' },
  { title: 'Paris of Java', place: 'Bandung, West Java', date: '04 Oct 2025 – 07 Oct 2025', image: photos.paris, color: 'peach' },
]

function MapArtwork() {
  return (
    <div className="map-art" aria-label="Illustrated map of Ciletuh">
      <svg viewBox="0 0 440 250" role="img" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
        <rect width="440" height="250" fill="#ece7ff" />
        <path d="M0 192 88 146l59 17 74-69 49 23 73-64 97 25v172H0Z" fill="#d8d0ff" />
        <path d="m-20 177 89-58 52 16 62-63 63 22 75-62 137 34M-8 214l90-57 71 26 74-62 50 14 92-77 82 22M20 249l82-56 70 21 78-70 63 16 75-66 78 21" fill="none" stroke="#b3a5f2" strokeWidth="2" />
        <path d="M20 0c22 50 50 50 54 94s51 56 50 108 29 24 43 48m23-260c-22 60-7 75 13 102s9 69 44 106 18 42 13 68M330-10c-38 50-10 91 19 111s10 73 60 101 20 48 10 58" fill="none" stroke="#c1b6f7" strokeWidth="2" />
        <path d="M28 211c67-31 99-92 148-104s57 13 102-11 84-56 135-50" fill="none" stroke="#fff" strokeWidth="7" />
        <path d="M28 211c67-31 99-92 148-104s57 13 102-11 84-56 135-50" fill="none" stroke="#9d8bfa" strokeWidth="2" strokeDasharray="5 6" />
        <circle cx="220" cy="119" r="13" fill="#ff647f" opacity=".18" />
        <circle cx="220" cy="119" r="6" fill="#ff4e70" stroke="white" strokeWidth="3" />
        <circle cx="345" cy="189" r="12" fill="#7455dc" opacity=".18" />
        <circle cx="345" cy="189" r="5" fill="#7455dc" stroke="white" strokeWidth="3" />
      </svg>
      <span className="map-label"><span className="map-dot" /> Geopark Ciletuh</span>
    </div>
  )
}

function Sidebar({ active, onNavigate, onBook }) {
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
      <div className="side-logo" aria-label="Roam">w<span>.</span></div>
      <nav className="side-nav" aria-label="Main navigation">
        {links.map(([icon, label]) => (
          <button key={label} className={`nav-icon ${active === label ? 'is-active' : ''}`} onClick={() => onNavigate(label)} aria-label={label} title={label}>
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
          <button className="promo-button" onClick={onBook}>Book a trip <Icon name="arrow" size={15} /></button>
        </div>
      </div>
    </aside>
  )
}

function SectionTitle({ children, action = 'See all' }) {
  return <div className="section-title"><h2>{children}</h2><button className="text-button">{action}<Icon name="arrow" size={13} /></button></div>
}

function App() {
  const [active, setActive] = useState('Overview')
  const [selectedDate, setSelectedDate] = useState(13)
  const [query, setQuery] = useState('')
  const [notice, setNotice] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)

  const notify = (message) => {
    setNotice(message)
    window.setTimeout(() => setNotice(''), 2600)
  }

  const visibleDestinations = destinations.filter((destination) =>
    `${destination.title} ${destination.location}`.toLowerCase().includes(query.toLowerCase()),
  )

  return (
    <main className="page-wrap">
      <div className="dashboard">
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation"><Icon name="menu" /></button>
        <div className={menuOpen ? 'sidebar-wrap sidebar-open' : 'sidebar-wrap'}>
          <Sidebar active={active} onNavigate={(label) => { setActive(label); setMenuOpen(false) }} onBook={() => notify('Your next adventure is just a click away!')} />
        </div>

        <section className="main-panel">
          <header className="topbar">
            <div className="welcome">
              <p className="eyebrow">MONDAY, JUNE 02, 2025</p>
              <h1>Hi, Atlas <span>✦</span></h1>
              <p>Where will the world take you today?</p>
            </div>
            <label className="search-box">
              <Icon name="search" size={17} />
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search destinations..." aria-label="Search destinations" />
              <kbd>⌘ K</kbd>
            </label>
            <button className="profile" onClick={() => notify('Signed in as Atlas Monroe')}>
              <span className="avatar">A</span>
              <span><strong>Atlas Monroe</strong><small>atlas@example.com</small></span>
              <span className="profile-chevron">⌄</span>
            </button>
          </header>

          <div className="dashboard-grid">
            <div className="primary-column">
              <div className="section-heading">
                <div><p className="eyebrow">CURATED FOR YOU</p><h2>Featured plan</h2></div>
                <div className="carousel-arrows"><button aria-label="Previous plan">‹</button><button aria-label="Next plan">›</button></div>
              </div>
              <article className="featured-card">
                <img src={photos.bali} alt="Tropical beach in Bali" />
                <div className="featured-info">
                  <span className="tag"><span /> TOP PICK</span>
                  <h3>The Quiet Side of Bali</h3>
                  <p>A little more island, a lot less rush.</p>
                  <div className="featured-meta"><span><Icon name="pin" size={14} /> Bali, Indonesia</span><span><Icon name="star" size={14} /> 4.9 <small>(320)</small></span></div>
                  <div className="featured-bottom"><span><small>TRIP FROM</small><strong>$4,876</strong></span><button onClick={() => notify('Bali getaway added to your trips')}>View trip <Icon name="arrow" size={14} /></button></div>
                </div>
              </article>

              <section className="destination-section">
                <SectionTitle>Near you</SectionTitle>
                <div className="destination-list">
                  {visibleDestinations.map((destination) => (
                    <article className="destination-row" key={destination.title}>
                      <img src={destination.image} alt="" />
                      <div className="destination-info">
                        <h3>{destination.title}</h3>
                        <p>{destination.location}</p>
                        <span><Icon name="star" size={12} /> {destination.rating} <small> · Nature escape</small></span>
                      </div>
                      <button className="round-arrow" aria-label={`View ${destination.title}`} onClick={() => notify(`${destination.title} added to your wishlist`)}><Icon name="arrow" size={15} /></button>
                    </article>
                  ))}
                  {visibleDestinations.length === 0 && <p className="empty-search">No nearby spots match “{query}”. Try another search.</p>}
                </div>
              </section>

              <section className="location-section">
                <SectionTitle action="Open map">Explore the map</SectionTitle>
                <MapArtwork />
                <div className="map-caption"><span><strong>West Java, Indonesia</strong><small>12 places to explore nearby</small></span><button onClick={() => notify('Map view is ready to explore')}>Explore <Icon name="arrow" size={14} /></button></div>
              </section>
            </div>

            <div className="secondary-column">
              <article className="dream-card">
                <div className="dream-icon"><Icon name="plane" size={19} /></div>
                <p className="eyebrow">MADE FOR YOUR WANDERLUST</p>
                <h2>Find your<br />dream destination</h2>
                <p>Let the good kind of lost find you.</p>
                <button onClick={() => document.querySelector('.search-box input')?.focus()}>Find my escape <Icon name="arrow" size={14} /></button>
                <span className="dream-orbit orbit-one" /><span className="dream-orbit orbit-two" />
              </article>

              <section className="calendar-card">
                <div className="calendar-heading"><div><p className="eyebrow">MAKE IT A DATE</p><h2>June 2025</h2></div><div className="calendar-arrows"><button aria-label="Previous month">‹</button><button aria-label="Next month">›</button></div></div>
                <div className="calendar-grid calendar-weekdays">{['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, index) => <span key={`${day}-${index}`}>{day}</span>)}</div>
                <div className="calendar-grid calendar-days">
                  {[26, 27, 28, 29, 30, 31, 1, ...Array.from({ length: 30 }, (_, index) => index + 2)].map((day, index) => (
                    <button key={`${day}-${index}`} className={`${index < 6 ? 'muted-day' : ''} ${day === selectedDate && index > 5 ? 'selected-day' : ''} ${[1, 18].includes(day) && index > 5 ? 'trip-day' : ''}`} onClick={() => index > 5 && setSelectedDate(day)} aria-label={`June ${day}`}>
                      {day}
                    </button>
                  ))}
                </div>
                <div className="calendar-legend"><span><i className="legend-lime" /> Your trip</span><span><i className="legend-purple" /> Selected day</span></div>
              </section>

              <section className="schedule-section">
                <SectionTitle>Coming up</SectionTitle>
                <p className="schedule-date">YOUR UPCOMING ADVENTURES</p>
                <div className="trip-list">
                  {trips.map((trip) => (
                    <article className="trip-row" key={trip.title}>
                      <img src={trip.image} alt="" />
                      <div className="trip-info"><h3>{trip.title}</h3><p>{trip.place}</p><small><Icon name="calendar" size={12} /> {trip.date}</small></div>
                      <span className={`trip-status ${trip.color}`} aria-label="Trip confirmed" />
                    </article>
                  ))}
                </div>
                <button className="all-trips" onClick={() => notify('You’re all caught up on your trips')}>See all trips <Icon name="arrow" size={14} /></button>
              </section>
            </div>
          </div>
          <footer className="dashboard-footer"><span>✦ &nbsp;Made for the moments in between.</span><span>GOOD THINGS ARE OUT THERE <span className="footer-spark">↗</span></span></footer>
        </section>
      </div>
      {notice && <div className="toast" role="status">{notice}</div>}
    </main>
  )
}

export default App
