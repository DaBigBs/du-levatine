import './App.css'

const menuItems = [
  {
    name: 'Zaatar Man’oushe',
    arabic: 'منقوشة زعتر',
    price: '18 SAR',
    image:
      'https://images.unsplash.com/photo-1628294896516-344152572ee8?auto=format&fit=crop&w=900&q=85',
    description:
      'Wild thyme, sesame, sumac, and extra virgin olive oil on blistered fresh dough.',
  },
  {
    name: 'Akkawi Cheese',
    arabic: 'منقوشة جبنة',
    price: '24 SAR',
    image:
      'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=900&q=85',
    description:
      'Salted Akkawi and mozzarella melt with nigella seeds and a soft golden edge.',
  },
  {
    name: 'Lahme Bil Ajeen',
    arabic: 'لحمة بعجين',
    price: '29 SAR',
    image:
      'https://images.unsplash.com/photo-1594007654729-407eedc4be65?auto=format&fit=crop&w=900&q=85',
    description:
      'Spiced beef, tomato, parsley, and pomegranate molasses with a bright lemon finish.',
  },
  {
    name: 'Jeddah Signature',
    arabic: 'توقيع جدة',
    price: '32 SAR',
    image:
      'https://images.unsplash.com/photo-1600628421055-4d30de868b8f?auto=format&fit=crop&w=900&q=85',
    description:
      'Labneh, zaatar, olive tapenade, roasted cherry tomatoes, and soft herbs.',
  },
  {
    name: 'Arabic Coffee Set',
    arabic: 'قهوة عربية',
    price: '16 SAR',
    image:
      'https://images.unsplash.com/photo-1518057111178-44a106bad636?auto=format&fit=crop&w=900&q=85',
    description:
      'Saudi coffee, dates, and a small sesame crisp for slow morning conversations.',
  },
  {
    name: 'Gathering Box',
    arabic: 'بوكس اللمة',
    price: '96 SAR',
    image:
      'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=85',
    description:
      'Six mini man’oushe, dips, pickles, olives, and hot tea for office or family tables.',
  },
  {
    name: 'Kashkaval Melt',
    arabic: 'منقوشة قشقوان',
    price: '26 SAR',
    image:
      'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=900&q=85',
    description:
      'Nutty kashkaval, mozzarella, and oregano baked until crisp at the edges.',
  },
  {
    name: 'Labneh Garden',
    arabic: 'لبنة وخضار',
    price: '22 SAR',
    image:
      'https://images.unsplash.com/photo-1540914124281-342587941389?auto=format&fit=crop&w=900&q=85',
    description:
      'Cool labneh, cucumber, mint, olives, tomato, and olive oil on warm dough.',
  },
  {
    name: 'Soujouk Cheese',
    arabic: 'سجق وجبنة',
    price: '31 SAR',
    image:
      'https://images.unsplash.com/photo-1601924582970-9238bcb495d9?auto=format&fit=crop&w=900&q=85',
    description:
      'Spicy soujouk, melted cheese, pickled chili, and a bright parsley finish.',
  },
  {
    name: 'Halloumi Honey',
    arabic: 'حلومي وعسل',
    price: '28 SAR',
    image:
      'https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=900&q=85',
    description:
      'Grilled halloumi, thyme honey, sesame, and cracked black pepper.',
  },
  {
    name: 'Shakshouka Flatbread',
    arabic: 'شكشوكة',
    price: '30 SAR',
    image:
      'https://images.unsplash.com/photo-1590412200988-a436970781fa?auto=format&fit=crop&w=900&q=85',
    description:
      'Tomato pepper sauce, soft egg, herbs, and a smoky chili oil drizzle.',
  },
  {
    name: 'Mint Lemon Cooler',
    arabic: 'ليمون نعناع',
    price: '14 SAR',
    image:
      'https://images.unsplash.com/photo-1523371683702-f9c9f00c15a9?auto=format&fit=crop&w=900&q=85',
    description:
      'Fresh lemon, mint, crushed ice, and a touch of cane sugar.',
  },
  {
    name: 'Breakfast Duo',
    arabic: 'ثنائي الفطور',
    price: '44 SAR',
    image:
      'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=900&q=85',
    description:
      'Two classic man’oushe with olives, pickles, dates, and coffee or tea.',
  },
]

const gallery = [
  {
    image:
      'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=700&q=85',
    label: 'Fresh dough',
  },
  {
    image:
      'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=700&q=85',
    label: 'Cafe mornings',
  },
  {
    image:
      'https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=700&q=85',
    label: 'Urban majlis',
  },
  {
    image:
      'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=700&q=85',
    label: 'Behind the counter',
  },
]

function App() {
  return (
    <main className="site-shell">
      <header className="topbar" aria-label="Primary">
        <a className="brand-mark" href="#hero" aria-label="du levantine home">
          <span className="brand-symbol">د</span>
          <span>
            <strong>du levantine</strong>
            <small>Man’oushe House</small>
          </span>
        </a>
        <nav>
          <a href="#story">Story</a>
          <a href="#menu">Menu</a>
          <a href="#visit">Visit</a>
        </nav>
      </header>

      <section className="hero-section" id="hero">
        <img
          className="hero-image"
          src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1800&q=90"
          alt="Fresh flatbread glowing in a wood-fired oven"
        />
        <div className="hero-overlay" />
        <div className="hero-content">
          <p className="eyebrow">Jeddah born. Beirut spirited.</p>
          <h1>
            A taste of Lebanon, made for Saudi mornings
          </h1>
          <p className="hero-copy">
            Hand-stretched dough, fragrant zaatar, melted cheese, and Saudi
            hospitality served in a polished city cafe rhythm.
          </p>
          <div className="hero-actions" aria-label="Website actions">
            <a className="button button-primary" href="#visit">
              Visit Us
            </a>
            <a className="button button-secondary" href="#menu">
              View Menu
            </a>
          </div>
        </div>
      </section>

      <section className="intro-band" aria-label="Brand highlights">
        <div>
          <span>03</span>
          <p>Minute oven finish</p>
        </div>
        <div>
          <span>100%</span>
          <p>Daily mixed dough</p>
        </div>
        <div>
          <span>7am</span>
          <p>Saudi breakfast ready</p>
        </div>
      </section>

      <section className="story-section section-grid" id="story">
        <div className="section-kicker">Our Story</div>
        <div>
          <h2>Lebanese bakery craft, tuned for a modern Saudi pace.</h2>
          <p>
            du levantine takes the everyday comfort of a Beirut bakery and gives
            it the quiet polish of a Jeddah boutique restaurant. The dough rests
            overnight, zaatar is blended with olive oil until glossy, cheese is
            folded fresh, and each man’oushe lands hot enough to perfume the
            table before the first sip of coffee.
          </p>
        </div>
        <aside className="texture-panel">
          <p lang="ar" dir="rtl">
            عجين طازج، زعتر بلدي، ضيافة سعودية، وروح متوسطية.
          </p>
        </aside>
      </section>

      <section className="identity-section">
        <div className="identity-copy">
          <p className="section-kicker">Saudi + Lebanese</p>
          <h2>A breakfast ritual with city energy.</h2>
          <p>
            Warm beige plaster, olive wood, charcoal signage, brass details, and
            soft Arabic lettering create a place that feels at home in Jeddah
            while staying rooted in the Levant.
          </p>
        </div>
        <div className="identity-tiles" aria-label="Cultural design notes">
          <span>Arabic type</span>
          <span>Mediterranean olive</span>
          <span>Saudi coffee</span>
          <span>Boutique cafe mood</span>
        </div>
      </section>

      <section className="menu-section" id="menu">
        <div className="section-heading">
          <p className="section-kicker">Menu</p>
          <h2>Fresh from the saj, plated with polish.</h2>
        </div>
        <div className="menu-grid">
          {menuItems.map((item) => (
            <article className="menu-card" key={item.name}>
              <img src={item.image} alt={item.name} />
              <div className="menu-card-content">
                <div>
                  <p lang="ar" dir="rtl">
                    {item.arabic}
                  </p>
                  <h3>{item.name}</h3>
                </div>
                <span>{item.price}</span>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="visit-section" id="visit">
        <div className="visit-card">
          <p className="section-kicker">Location</p>
          <h2>Al Rawdah, Jeddah</h2>
          <p>Prince Saud Al Faisal Street, near boutique cafes and morning traffic.</p>
        </div>
        <div className="visit-card">
          <p className="section-kicker">Hours</p>
          <h2>7:00 AM - 12:00 AM</h2>
          <p>Open daily for breakfast, lunch, gatherings, and late cafe stops.</p>
        </div>
        <div className="visit-card dark">
          <p className="section-kicker">Contact</p>
          <h2>+966 55 000 2026</h2>
          <p>hello@dulevantine.sa</p>
        </div>
      </section>

      <section className="social-section" aria-label="Instagram gallery">
        <div className="section-heading">
          <p className="section-kicker">@dulevantine.sa</p>
          <h2>Morning heat, cafe calm, behind-the-scenes craft.</h2>
        </div>
        <div className="gallery-grid">
          {gallery.map((item) => (
            <figure key={item.label}>
              <img src={item.image} alt={item.label} />
              <figcaption>{item.label}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <footer className="footer">
        <a className="brand-mark" href="#hero" aria-label="du levantine home">
          <span className="brand-symbol">د</span>
          <span>
            <strong>du levantine</strong>
            <small>Man’oushe House</small>
          </span>
        </a>
        <nav aria-label="Footer">
          <a href="#story">Story</a>
          <a href="#menu">Menu</a>
          <a href="#visit">Visit</a>
        </nav>
        <p>Instagram · TikTok · Snap · hello@dulevantine.sa</p>
      </footer>
    </main>
  )
}

export default App
