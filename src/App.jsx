import React, { useEffect, useState } from 'react'
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  ChevronDown,
  Clock3,
  Flower2,
  Heart,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Star,
  X,
} from 'lucide-react'

const phoneNumber = '+918960306353'
const displayPhone = '+91 89603 06353'
const address = 'Sanjarpur, Khand Wari, Azamgarh, Uttar Pradesh 223227'
const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`The Heritage Marriage Hall & Hotel, ${address}`)}`

const photos = {
  exterior: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=82',
  hero: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=2200&q=85',
  room: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=82',
  roomDetail: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=82',
  wedding: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=85',
  hall: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1200&q=82',
  celebration: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=82',
  detail: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=82',
}

const galleryItems = [
  { title: 'A grand arrival', category: 'Hotel Exterior', image: photos.exterior, shape: 'portrait' },
  { title: 'A place to settle in', category: 'Rooms', image: photos.room, shape: 'landscape' },
  { title: 'The celebration begins', category: 'Marriage Hall', image: photos.hall, shape: 'square' },
  { title: 'Every detail, considered', category: 'Wedding Decorations', image: photos.wedding, shape: 'landscape' },
  { title: 'Gathered together', category: 'Events', image: photos.celebration, shape: 'portrait' },
  { title: 'A quiet moment', category: 'Rooms', image: photos.detail, shape: 'square' },
]

const galleryCategories = ['All moments', 'Hotel Exterior', 'Rooms', 'Marriage Hall', 'Wedding Decorations', 'Events']

function openWhatsApp(message) {
  const url = `https://wa.me/${phoneNumber.replace('+', '')}?text=${encodeURIComponent(message)}`
  window.open(url, '_blank', 'noopener,noreferrer')
}

function hideUnavailableImage(event) {
  event.currentTarget.style.display = 'none'
}

function WhatsAppButton({ children, className = '', message, icon = true }) {
  return (
    <button className={className} type="button" onClick={() => openWhatsApp(message)}>
      {children}
      {icon && <ArrowUpRight size={16} strokeWidth={1.6} aria-hidden="true" />}
    </button>
  )
}

function SectionEyebrow({ children, light = false }) {
  return <p className={`eyebrow ${light ? 'eyebrow-light' : ''}`}>{children}</p>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState('All moments')
  const [formStatus, setFormStatus] = useState({ room: '', wedding: '', contact: '' })

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 },
    )
    document.querySelectorAll('.reveal').forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  const sendForm = (event, type) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const fields = [...formData.entries()]
      .filter(([, value]) => value.trim())
      .map(([key, value]) => `${key.replaceAll('_', ' ')}: ${value}`)
      .join('\n')
    const enquiryType = type === 'contact' ? 'general' : type
    openWhatsApp(`Hello The Heritage, I have a ${enquiryType} enquiry.\n\n${fields}`)
    setFormStatus((current) => ({
      ...current,
      [type]: 'Your WhatsApp enquiry is ready. Please send it in WhatsApp to reach the team.',
    }))
    event.currentTarget.reset()
  }

  const visibleGallery = activeCategory === 'All moments'
    ? galleryItems
    : galleryItems.filter((item) => item.category === activeCategory)

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="demo-banner">
        <span className="demo-dot" />
        Unofficial demo website <span className="demo-divider">·</span> Imagery shown is illustrative, not of the property
      </div>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="The Heritage home" onClick={closeMenu}>
          <span className="brand-mark"><Flower2 size={26} strokeWidth={1.2} /></span>
          <span className="brand-copy">
            <span className="brand-name">The Heritage</span>
            <span className="brand-subtitle">MARRIAGE HALL & HOTEL</span>
          </span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={`main-nav ${menuOpen ? 'nav-open' : ''}`} aria-label="Main navigation">
          <a href="#stay" onClick={closeMenu}>Stay</a>
          <a href="#celebrate" onClick={closeMenu}>Celebrate</a>
          <a href="#gallery" onClick={closeMenu}>Gallery</a>
          <a href="#our-story" onClick={closeMenu}>Our place</a>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Get in touch <ArrowUpRight size={14} /></a>
        </nav>
      </header>

      <main id="main">
        <section className="hero" id="top" aria-labelledby="hero-heading">
          <img
            className="hero-image"
            src={photos.hero}
            alt="Illustrative image of an elegantly arranged celebration venue"
            fetchPriority="high"
            onError={hideUnavailableImage}
          />
          <div className="hero-shade" />
          <div className="hero-content">
            <div className="hero-kicker"><span /> SANJARPUR · AZAMGARH <span /></div>
            <h1 id="hero-heading">Where Comfort<br />Meets <em>Celebration</em></h1>
            <p>Experience comfortable stays and memorable celebrations at The Heritage, Sanjarpur, Azamgarh.</p>
            <div className="hero-actions">
              <a className="button button-light" href="#stay">Explore Our Rooms <ArrowDownRight size={17} /></a>
              <a className="button button-outline-light" href="#celebrate">Plan Your Celebration <ArrowUpRight size={16} /></a>
            </div>
          </div>
          <div className="hero-bottom">
            <span className="hero-caption">A PLACE FOR THE MOMENTS THAT MATTER</span>
            <a href="#welcome" aria-label="Scroll to discover"><ArrowDown size={18} /></a>
            <span className="hero-caption hero-caption-right">THE HERITAGE · SANJARPUR</span>
          </div>
          <span className="photo-disclaimer">Illustrative image</span>
        </section>

        <section className="welcome section-pad" id="welcome">
          <div className="welcome-aside reveal">
            <span className="section-index">01 / A WARM WELCOME</span>
            <div className="welcome-stamp"><span>THE</span><Flower2 size={20} /><span>HERITAGE</span></div>
          </div>
          <div className="welcome-copy reveal">
            <SectionEyebrow>A stay. A gathering. A memory.</SectionEyebrow>
            <h2>Some places are made<br />for <em>coming together.</em></h2>
            <p>In Sanjarpur, The Heritage brings hotel accommodation and celebrations together under one roof. Whether you are planning a stay or a special day, our team is here to help you make it yours.</p>
            <a className="text-link" href="#our-story">Discover The Heritage <ArrowRight size={16} /></a>
          </div>
          <div className="welcome-image-wrap reveal">
            <img src={photos.detail} alt="Illustrative image of a calm hotel guest room" loading="lazy" onError={hideUnavailableImage} />
            <span className="image-note">A softer kind of stay <span>Illustrative imagery</span></span>
          </div>
        </section>

        <section className="stay section-pad" id="stay">
          <div className="section-heading reveal">
            <div>
              <SectionEyebrow>Rest easy</SectionEyebrow>
              <h2>A little space<br />to <em>feel at home.</em></h2>
            </div>
            <div className="heading-side">
              <span className="section-index">02 / THE STAY</span>
              <p>Ask us about room availability and details for your dates. Our team will be happy to help.</p>
            </div>
          </div>
          <div className="rooms-grid">
            <article className="room-card reveal">
              <div className="room-image">
                <img src={photos.room} alt="Illustrative hotel room with a neatly made bed" loading="lazy" onError={hideUnavailableImage} />
                <span className="image-tag">Illustrative image</span>
              </div>
              <div className="room-info">
                <div><span className="room-number">01</span><h3>Rooms at The Heritage</h3></div>
                <p>Room types, facilities and rates are shared by the property team on enquiry.</p>
                <a className="text-link" href="#room-enquiry">Enquire about a stay <ArrowRight size={16} /></a>
              </div>
            </article>
            <article className="room-card room-card-offset reveal">
              <div className="room-image">
                <img src={photos.roomDetail} alt="Illustrative view of an inviting hotel room" loading="lazy" onError={hideUnavailableImage} />
                <span className="image-tag">Illustrative image</span>
              </div>
              <div className="room-info">
                <div><span className="room-number">02</span><h3>Your stay, your way</h3></div>
                <p>Tell us what you need and when you are visiting. We will confirm the available options directly.</p>
                <a className="text-link" href="#room-enquiry">Ask about your visit <ArrowRight size={16} /></a>
              </div>
            </article>
          </div>
          <form className="room-enquiry-form reveal" id="room-enquiry" onSubmit={(event) => sendForm(event, 'room')}>
            <div className="room-form-intro">
              <SectionEyebrow>Room enquiry</SectionEyebrow>
              <h3>Tell us about your stay.</h3>
              <p>Ask about availability, room options and details for your visit.</p>
            </div>
            <div className="room-form-fields">
              <label>Your name<input name="customer_name" type="text" autoComplete="name" placeholder="Your full name" required /></label>
              <label>Phone number<input name="phone_number" type="tel" inputMode="tel" autoComplete="tel" pattern="[+\d\s()-]{8,18}" placeholder="+91 00000 00000" required /></label>
              <label>Check-in date<input name="check_in_date" type="date" /></label>
              <label>Check-out date<input name="check_out_date" type="date" /></label>
              <label>Guests<input name="guests" type="number" min="1" placeholder="Number of guests" /></label>
              <label className="room-requirements">Additional requirements<textarea name="additional_requirements" rows="2" placeholder="Anything you would like to ask?" /></label>
              <button type="submit" className="button button-dark form-submit">Prepare room enquiry <ArrowUpRight size={16} /></button>
              <p className="form-privacy">Your enquiry opens in WhatsApp. Availability and details are confirmed by the property team.</p>
              {formStatus.room && <p className="form-status" role="status"><Check size={15} />{formStatus.room}</p>}
            </div>
          </form>
          <p className="owner-note"><span /> Specific room categories, facilities and prices should be confirmed directly with the property.</p>
        </section>

        <section className="celebrate" id="celebrate">
          <div className="celebrate-image">
            <img src={photos.wedding} alt="Illustrative image of a wedding celebration setup" loading="lazy" onError={hideUnavailableImage} />
            <span className="image-tag">Illustrative image</span>
          </div>
          <div className="celebrate-copy">
            <SectionEyebrow light>Gather, celebrate, remember</SectionEyebrow>
            <span className="section-index section-index-light">03 / YOUR OCCASION</span>
            <h2>Make room<br />for <em>the moment.</em></h2>
            <p>From a wedding celebration to a family gathering, share your plans with us. We will help you explore the marriage hall and banquet options available at The Heritage.</p>
            <div className="occasion-list">
              <span><Heart size={15} /> Weddings & celebrations</span>
              <span><Flower2 size={15} /> Marriage hall enquiries</span>
              <span><CalendarDays size={15} /> Banquet & event enquiries</span>
            </div>
            <a className="button button-light" href="#wedding-enquiry">Plan Your Wedding <ArrowUpRight size={16} /></a>
          </div>
        </section>

        <section className="wedding-enquiry section-pad" id="wedding-enquiry">
          <div className="enquiry-intro reveal">
            <SectionEyebrow>Tell us what you are dreaming of</SectionEyebrow>
            <h2>Let the planning<br /><em>begin here.</em></h2>
            <p>Share a few details and we’ll prepare your enquiry in WhatsApp, ready for you to send to The Heritage team.</p>
            <div className="enquiry-direct">
              <span className="round-icon"><MessageCircle size={18} /></span>
              <div><span>Prefer a conversation?</span><a href={`tel:${phoneNumber}`}>{displayPhone}</a></div>
            </div>
          </div>
          <form className="enquiry-form reveal" onSubmit={(event) => sendForm(event, 'wedding')}>
            <div className="form-topline"><span>YOUR CELEBRATION ENQUIRY</span><span>01 — 06</span></div>
            <div className="form-grid">
              <label>Customer name<input name="customer_name" type="text" autoComplete="name" placeholder="Your full name" required /></label>
              <label>Phone number<input name="phone_number" type="tel" inputMode="tel" autoComplete="tel" pattern="[+\d\s()-]{8,18}" placeholder="+91 00000 00000" required /></label>
              <label>Event type
                <span className="select-wrap"><select name="event_type" defaultValue="" required>
                  <option value="" disabled>Select an occasion</option>
                  <option>Wedding</option><option>Family celebration</option><option>Banquet / event</option><option>Other occasion</option>
                </select><ChevronDown size={15} /></span>
              </label>
              <label>Event date<input name="event_date" type="date" /></label>
              <label>Expected guests<input name="expected_guests" type="number" min="1" placeholder="Approximate number" /></label>
              <label className="full-field">Additional requirements<textarea name="additional_requirements" rows="3" placeholder="Anything you would like us to know?" /></label>
            </div>
            <button type="submit" className="button button-dark form-submit">Prepare WhatsApp enquiry <ArrowUpRight size={16} /></button>
            <p className="form-privacy">Your enquiry opens in WhatsApp. No booking is confirmed until the property team responds.</p>
            {formStatus.wedding && <p className="form-status" role="status"><Check size={15} />{formStatus.wedding}</p>}
          </form>
        </section>

        <section className="gallery section-pad" id="gallery">
          <div className="gallery-heading reveal">
            <div><SectionEyebrow>Little glimpses</SectionEyebrow><h2>A sense of <em>the place.</em></h2></div>
            <span className="section-index">04 / A VISUAL NOTE</span>
          </div>
          <div className="gallery-notice"><span>Illustrative imagery</span> These images suggest the atmosphere only and are not photographs of The Heritage. Property photography to be added after owner approval.</div>
          <div className="gallery-filters" role="group" aria-label="Filter gallery">
            {galleryCategories.map((category) => (
              <button
                key={category}
                type="button"
                className={activeCategory === category ? 'filter-active' : ''}
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
              >{category}</button>
            ))}
          </div>
          <div className="gallery-grid">
            {visibleGallery.map((item, index) => (
              <figure className={`gallery-item gallery-${item.shape} reveal`} key={item.title}>
                <img src={item.image} alt={`${item.title} — illustrative, not a photograph of The Heritage`} loading="lazy" onError={hideUnavailableImage} />
                <figcaption><span>{item.category}</span><strong>{item.title}</strong><span className="gallery-count">0{index + 1}</span></figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="our-story section-pad" id="our-story">
          <div className="story-image reveal">
            <img src={photos.hall} alt="Illustrative image of a decorated banquet space" loading="lazy" onError={hideUnavailableImage} />
            <span className="image-tag">Illustrative image</span>
            <div className="rating-badge">
              <span><Star size={15} fill="currentColor" /> 4.8 / 5</span>
              <small>23 reviews · Google Hotels listing</small>
            </div>
          </div>
          <div className="story-copy reveal">
            <SectionEyebrow>Rooted in Sanjarpur</SectionEyebrow>
            <span className="section-index">05 / OUR PLACE</span>
            <h2>Made for warm<br /><em>welcomes.</em></h2>
            <p>The Heritage Marriage Hall & Hotel is in Sanjarpur, Azamgarh — a place to stay, gather and celebrate. Come by for a visit or speak with our team about what you have in mind.</p>
            <div className="story-details">
              <span><MapPin size={16} /> Sanjarpur, Azamgarh</span>
              <span><Clock3 size={16} /> Hours: please confirm with the property</span>
            </div>
            <a className="text-link" href={mapsUrl} target="_blank" rel="noreferrer">Find us on Google Maps <ArrowUpRight size={16} /></a>
          </div>
        </section>

        <section className="contact section-pad" id="contact">
          <div className="contact-heading reveal">
            <SectionEyebrow>We would love to hear from you</SectionEyebrow>
            <h2>Good things start<br />with <em>a hello.</em></h2>
          </div>
          <div className="contact-grid">
            <div className="contact-details reveal">
              <a className="contact-method" href={`tel:${phoneNumber}`}>
                <span className="round-icon"><Phone size={17} /></span>
                <span><small>Call The Heritage</small><strong>{displayPhone}</strong></span>
                <ArrowUpRight size={17} />
              </a>
              <WhatsAppButton
                className="contact-method"
                message="Hello The Heritage, I would like to make an enquiry. Please get in touch."
              >
                <span className="round-icon"><MessageCircle size={17} /></span>
                <span><small>Write to us on WhatsApp</small><strong>Start a conversation</strong></span>
              </WhatsAppButton>
              <a className="contact-method" href={mapsUrl} target="_blank" rel="noreferrer">
                <span className="round-icon"><MapPin size={17} /></span>
                <span><small>Visit us</small><strong>Sanjarpur, Khand Wari,<br />Azamgarh, Uttar Pradesh 223227</strong></span>
                <ArrowUpRight size={17} />
              </a>
              <div className="map-card">
                <iframe
                  title="Map showing the Sanjarpur, Azamgarh area"
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(`Sanjarpur, Khand Wari, Azamgarh, Uttar Pradesh 223227`)}&output=embed`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
                <a href={mapsUrl} target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={14} /></a>
              </div>
            </div>
            <form className="contact-form reveal" onSubmit={(event) => sendForm(event, 'contact')}>
              <span className="section-index">A QUICK NOTE</span>
              <h3>How can we help?</h3>
              <label>Your name<input name="customer_name" type="text" autoComplete="name" placeholder="Your name" required /></label>
              <label>Phone number<input name="phone_number" type="tel" inputMode="tel" autoComplete="tel" pattern="[+\d\s()-]{8,18}" placeholder="+91 00000 00000" required /></label>
              <label>Your message<textarea name="message" rows="4" placeholder="Tell us what you are looking for..." required /></label>
              <button className="button button-dark form-submit" type="submit">Prepare enquiry <ArrowUpRight size={16} /></button>
              <p className="form-privacy">Opens WhatsApp with your message. The team will respond directly.</p>
              {formStatus.contact && <p className="form-status" role="status"><Check size={15} />{formStatus.contact}</p>}
            </form>
          </div>
        </section>

        <section className="closing-banner">
          <img src={photos.celebration} alt="" loading="lazy" onError={hideUnavailableImage} />
          <div className="closing-overlay" />
          <div className="closing-content reveal">
            <span>A PLACE TO STAY. A PLACE TO CELEBRATE.</span>
            <h2>Your next chapter<br />starts <em>at The Heritage.</em></h2>
            <a className="button button-light" href="#contact">Get in touch <ArrowRight size={16} /></a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main">
          <a className="brand footer-brand" href="#top">
            <span className="brand-mark"><Flower2 size={26} strokeWidth={1.2} /></span>
            <span className="brand-copy"><span className="brand-name">The Heritage</span><span className="brand-subtitle">MARRIAGE HALL & HOTEL</span></span>
          </a>
          <p>For stays and celebrations<br />in Sanjarpur, Azamgarh.</p>
          <a className="footer-phone" href={`tel:${phoneNumber}`}>{displayPhone}<ArrowUpRight size={15} /></a>
          <a href="#top" className="back-top">Back to top <ArrowDown size={14} /></a>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} The Heritage Marriage Hall & Hotel</span>
          <span>Unofficial demo website · Not an official property website</span>
          <span>Imagery is illustrative; property details to be confirmed.</span>
        </div>
      </footer>

      <a className="mobile-whatsapp" href={`https://wa.me/${phoneNumber.replace('+', '')}?text=${encodeURIComponent('Hello The Heritage, I would like to make an enquiry.')}`} target="_blank" rel="noreferrer">
        <MessageCircle size={18} /> Enquire on WhatsApp
      </a>
    </>
  )
}

export default App
