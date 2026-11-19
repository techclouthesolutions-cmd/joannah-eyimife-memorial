import { useEffect, useState } from "react";
import {
  ArrowDown, ArrowRight, CalendarDays, Camera, ChevronDown, Heart,
  MapPin, Menu, Navigation, Quote, Share2, X
} from "lucide-react";

const gallery = [
  { title: "A life beautifully lived", note: "Portraits and treasured moments", image: "/images/bgimage.png" },
  { title: "Family and togetherness", note: "The people who made every moment special", image: "/images/bgimage.png" },
  { title: "Joy in every season", note: "Celebrations, laughter and lasting memories", image: "/images/bgimage.png" },
  { title: "A legacy of love", note: "Memories that will live on", image: "/images/bgimage.png" },
];

const moreGallery = [
  { title: "Precious moments", note: "A lifetime of memories", image: "/images/bgimage.png" },
  { title: "Family bonds", note: "Together through the years", image: "/images/bgimage.png" },
  { title: "A treasured smile", note: "Moments to hold close", image: "/images/bgimage.png" },
  { title: "Love that remains", note: "Her memory lives on", image: "/images/bgimage.png" },
];

const storyImages = [
  { src: "/images/image1.jpeg", alt: "Joannah Eyimife portrait" },
  { src: "/images/image1.jpeg", alt: "Joannah Eyimife smiling" },
  { src: "/images/image1.jpeg", alt: "Joannah Eyimife with loved ones" },
  { src: "/images/image1.jpeg", alt: "A treasured memory of Joannah Eyimife" },
];

const burialArrangements = [
  {
    date: "Thursday, January 28, 2027",
    activity: "Evening Service",
    time: "6pm to 8pm",
    location: "Kajola Kabba Kogi State",
    directions: "https://www.google.com/maps/search/?api=1&query=H72F%2BVQP%2C+Alh.+Onilewura+St%2C+Egbe%2C+Lagos+102213%2C+Nigeria",
  },
  {
    date: "Friday, January 29, 2027",
    activity: "Church Service",
    time: "9am to 11am",
    location: "Anglican Church Kajola Kabba Kogi State",
    directions: "https://www.google.com/maps/search/?api=1&query=H72F%2BVQP%2C+Alh.+Onilewura+St%2C+Egbe%2C+Lagos+102213%2C+Nigeria",
  },
];

const tributes = [
  {
    initials: "AE",
    name: "Pastor Alfred Eyimife",
    date: "Nov, 2026",
    message:
      "Your love, kindness and wisdom remain part of the lives you touched. You will always be remembered with gratitude and affection.",
  },
  {
    initials: "BM",
    name: "Mrs Bukola Molu",
    date: "Nov 2026",
    message:
      "Some lives leave footprints that time can never erase. Thank you for the memories, the warmth and the example you shared.",
  },
  {
    initials: "TE",
    name: "Tomison Eyimife",
    date: "Nov, 2026",
    message:
      "Your love and guidance will remain with us always. We will treasure every memory and carry your lessons through generations.",
  },
  {
    initials: "AF",
    name: "Mrs Adenike Felicia Adebayo",
    date: "Dec 2026",
    message:
      "Your kindness and generosity touched many lives. Though you are gone, your beautiful legacy will continue to live on.",
  },
  {
    initials: "PE",
    name: "Mr Paul Dada Eyimife",
    date: "Dec, 2026",
    message:
      "You will always be remembered for the warmth, joy and encouragement you brought into the lives of those around you.",
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showAllTributes, setShowAllTributes] = useState(false);
  const [copied, setCopied] = useState(false);
  const [biographyOpen, setBiographyOpen] = useState(false);
  const [showMorePhotos, setShowMorePhotos] = useState(false);
  const [activeStoryImage, setActiveStoryImage] = useState(0);

  useEffect(() => {
    // Preload every portrait so the next photograph is ready before it fades in.
    storyImages.forEach((photo) => {
      const image = new Image();
      image.src = photo.src;
    });

    const slideshow = window.setInterval(() => {
      setActiveStoryImage((current) => (current + 1) % storyImages.length);
    }, 4500);

    return () => window.clearInterval(slideshow);
  }, []);

  const sharePage = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Joannah Eyimife Memorial",
          text: "Remembering and celebrating the life of Joannah Eyimife.",
          url: window.location.href,
        });
      } catch { /* The visitor dismissed the share sheet. */ }
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const shareInvitation = async () => {
    const invitationUrl = `${window.location.origin}${window.location.pathname}#service`;
    const shareData = {
      title: "Celebration of Life — Mrs Joannah Eyimife",
      text: "You are warmly invited to celebrate the life and memories of Mrs Joannah Eyimife. View the family invitation and programme:",
      url: invitationUrl,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch {
        // The visitor may close the share sheet; no error needs to be shown.
      }
      return;
    }

    try {
      await navigator.clipboard.writeText(invitationUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      window.prompt("Copy the invitation link:", invitationUrl);
    }
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <style>{`
        .service-section { position: relative; overflow: hidden; }
        .service-invitation { position: relative; isolation: isolate; }
        .floral-frame { position: absolute; inset: 0; overflow: hidden; pointer-events: none; z-index: 0; }
        .floral-spray { position: absolute; display: flex; align-items: center; gap: 5px; opacity: .9; filter: drop-shadow(0 5px 9px rgba(0,0,0,.16)); }
        .floral-spray span { display: inline-block; transform-origin: 50% 85%; animation: flower-sway 5.5s ease-in-out infinite; }
        .floral-spray span:nth-child(2) { animation-delay: -.9s; }
        .floral-spray span:nth-child(3) { animation-delay: -1.8s; }
        .floral-top-left { top: 18px; left: 16px; transform: rotate(-18deg); }
        .floral-top-right { top: 24px; right: 14px; transform: rotate(18deg) scaleX(-1); }
        .floral-bottom-left { bottom: 28px; left: 12px; transform: rotate(12deg); }
        .floral-bottom-right { bottom: 20px; right: 12px; transform: rotate(-12deg) scaleX(-1); }
        .floral-spray span:nth-child(1) { font-size: clamp(25px, 4vw, 44px); }
        .floral-spray span:nth-child(2) { font-size: clamp(18px, 3vw, 30px); }
        .floral-spray span:nth-child(3) { font-size: clamp(14px, 2.4vw, 24px); }
        .floating-petals { position: absolute; inset: 0; overflow: hidden; pointer-events: none; z-index: 0; }
        .floating-petals i { position: absolute; top: -35px; font-style: normal; opacity: 0; animation: petal-drift 13s linear infinite; }
        .floating-petals i:nth-child(1) { left: 12%; animation-delay: 0s; }
        .floating-petals i:nth-child(2) { left: 29%; animation-delay: 3s; animation-duration: 16s; }
        .floating-petals i:nth-child(3) { left: 68%; animation-delay: 1.5s; animation-duration: 15s; }
        .floating-petals i:nth-child(4) { left: 87%; animation-delay: 5s; animation-duration: 17s; }
        .service-invitation > :not(.floral-frame):not(.floating-petals) { position: relative; z-index: 1; }
        .invitation-share-wrap { display: flex; justify-content: center; margin: 34px auto 8px; }
        .invitation-share-button { display: inline-flex; align-items: center; justify-content: center; gap: 10px; padding: 15px 27px; border: 1px solid #e8c47b; border-radius: 999px; background: linear-gradient(135deg,#f6d99b,#d7a84f); color: #173d30; font: inherit; font-size: 12px; font-weight: 800; letter-spacing: .13em; cursor: pointer; box-shadow: 0 8px 24px rgba(0,0,0,.18); transition: transform .25s ease, box-shadow .25s ease, filter .25s ease; }
        .invitation-share-button:hover { transform: translateY(-3px); box-shadow: 0 13px 30px rgba(0,0,0,.24); filter: saturate(1.12); }
        .invitation-share-button:focus-visible { outline: 3px solid #fff; outline-offset: 4px; }
        @keyframes flower-sway { 0%,100% { transform: rotate(-4deg) translateY(0); } 50% { transform: rotate(5deg) translateY(-5px); } }
        @keyframes petal-drift { 0% { transform: translate3d(0,-20px,0) rotate(0deg); opacity: 0; } 12% { opacity: .55; } 80% { opacity: .42; } 100% { transform: translate3d(55px,620px,0) rotate(260deg); opacity: 0; } }
        @media (max-width: 640px) {
          .floral-top-left { top: 8px; left: 3px; }
          .floral-top-right { top: 8px; right: 3px; }
          .floral-bottom-left { bottom: 8px; left: 2px; }
          .floral-bottom-right { bottom: 8px; right: 2px; }
          .invitation-share-button { padding: 13px 19px; font-size: 10px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .floral-spray span, .floating-petals i { animation: none !important; }
          .invitation-share-button { transition: none; }
        }
      `}</style>
      <div className="announcement"><span className="gold-dot" /> A LIFE REMEMBERED. A LEGACY THAT LIVES ON.</div>

      <header className="header">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark">J<span>✦</span>E</span>
          <span className="brand-name">JOANNAH EYIMIFE<small>IN LOVING MEMORY</small></span>
        </a>
        <button className="mobile-menu" aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          <a href="#story" onClick={closeMenu}>Her Story</a>
          <a href="#gallery" onClick={closeMenu}>Gallery</a>
          <a href="#service" onClick={closeMenu}>Celebration of Life</a>
          <a href="#tributes" onClick={closeMenu}>Tributes</a>
          <button className="nav-share" onClick={sharePage}><Share2 size={15} /> {copied ? "Link copied" : "Share memorial"}</button>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-image" />
          <div className="hero-shade" />
          <div className="hero-content">
            <p className="eyebrow light">IN LOVING MEMORY OF</p>
            <div className="ornament"><span /> ✦ <span /></div>
            <h1>Mrs Joannah<br /><em>Eyimife Arokoyo(JP)</em></h1>
            <p className="hero-subtitle">A beautiful life. A precious legacy. An everlasting love.</p>
            <p className="hero-copy">Though she is no longer with us in person, the love she gave and the lives she touched will remain forever.</p>
            <a href="#story" className="gold-button">CELEBRATE HER LIFE <ArrowDown size={16} /></a>
          </div>
          <div className="hero-bottom"><span>FOREVER IN OUR HEARTS</span><span className="hero-line" /><span>✦</span></div>
        </section>

        <section className="intro section-wrap">
          <div className="intro-symbol">❝</div>
          <p className="intro-quote">“A life so beautifully lived deserves to be beautifully remembered.”</p>
          <p className="intro-note">We invite family, friends and all whose lives she touched to remember, celebrate and honour our Mother, Grandmother, Great-Grand Mother Mrs  Joannah Titilayo Eyimife Arokoyo.</p>
        </section>

        <section className="story section-wrap" id="story">
          <div className="story-photo story-photo-slideshow">
            {storyImages.map((photo, index) => (
              <img
                key={`${photo.src}-${index}`}
                src={photo.src}
                alt={photo.alt}
                className={index === activeStoryImage ? "story-slide active" : "story-slide"}
                aria-hidden={index !== activeStoryImage}
              />
            ))}
            <div className="story-slide-dots" aria-label="Choose a photograph">
              {storyImages.map((photo, index) => (
                <button
                  key={`${photo.src}-${index}`}
                  type="button"
                  className={index === activeStoryImage ? "story-dot active" : "story-dot"}
                  onClick={() => setActiveStoryImage(index)}
                  aria-label={`Show photograph ${index + 1}`}
                  aria-pressed={index === activeStoryImage}
                />
              ))}
            </div>
            <div className="photo-caption">100 YEARS</div>
          </div>
          <div className="story-copy">
            <p className="eyebrow">THE WOMAN WE CELEBRATE</p>
            <h2>A story worth<br /><em>remembering.</em></h2>
            <div className="small-rule" />
            <p>Every life is a story. Some stories become part of the hearts and histories of generations. Mrs Joannah Eyimife’s story is one we gather to honour with love, gratitude and deep appreciation.</p>
            <p>This space is dedicated to sharing the chapters that made her who she was — her beginnings, the people she loved, the values she lived by and the memories that will continue to bring comfort and inspiration.</p>
            <button className="placeholder-note biography-trigger" onClick={() => setBiographyOpen(true)}>
              Read her full biography <ArrowRight size={14} />
            </button>
          </div>
        </section>

        {biographyOpen && (
          <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setBiographyOpen(false); }}>
            <section className="biography-modal" role="dialog" aria-modal="true" aria-labelledby="biography-title">
              <button className="modal-close" onClick={() => setBiographyOpen(false)} aria-label="Close biography"><X /></button>
              <p className="eyebrow">HER JOURNEY. HER STORY. HER LEGACY.</p>
              <h2 id="biography-title">The life of <em> Mrs Joannah Eyimife</em></h2>
              <div className="small-rule" />
              <p>Joannah Eyimife’s biography will be shared here as a tribute to the remarkable woman her family and loved ones cherish.</p>
              <p>This dedicated space will tell the story of her early life and upbringing, her family, the values she held dear, her relationships, her contributions and the memories she leaves behind.</p>
              <p>This dedicated space will tell the story of her early life and upbringing, her family, the values she held dear, her relationships, her contributions and the memories she leaves behind.</p>
              <p>This dedicated space will tell the story of her early life and upbringing, her family, the values she held dear, her relationships, her contributions and the memories she leaves behind.</p>
              <p>This dedicated space will tell the story of her early life and upbringing, her family, the values she held dear, her relationships, her contributions and the memories she leaves behind.</p>
              <p>This dedicated space will tell the story of her early life and upbringing, her family, the values she held dear, her relationships, her contributions and the memories she leaves behind.</p>
             
              <p className="bio-editor-note">The family’s verified biography has not yet been provided. We have intentionally left personal dates and life details blank rather than inventing her story.</p>
              
            <button className="gold-button" onClick={() => setBiographyOpen(false)}>CLOSE BIOGRAPHY</button>
            </section>
          </div>
        )}

        <section className="legacy-band">
          <div className="legacy-inner">
            <p className="eyebrow light">MORE THAN MEMORIES</p>
            <h2>Her legacy lives<br /><em>in all of us.</em></h2>
            <p>The kindness she shared, the lessons she taught and the love she planted continue to grow in the people who knew her.</p>
            <div className="legacy-stats">
              <div><Heart /><strong>LOVE</strong><span>That never fades</span></div>
              <div><Camera /><strong>MEMORIES</strong><span>That time cannot erase</span></div>
              <div><Quote /><strong>LEGACY</strong><span>That lives through generations</span></div>
            </div>
          </div>
        </section>

        <section className="gallery-section section-wrap" id="gallery">
          <div className="section-heading">
            <p className="eyebrow">A COLLECTION OF MOMENTS</p>
            <h2>Memories to <em>treasure.</em></h2>
            <p>Every photograph holds a moment. Every moment tells a story.</p>
          </div>
          <div className="gallery-grid">
            {gallery.map((item, index) => (
              <article className={`gallery-card gallery-card-${index + 1}`} key={item.title}>
                <img src={item.image} alt={item.title} />
                <div className="gallery-overlay"><span>{item.title}</span><small>{item.note}</small></div>
              </article>
            ))}
          </div>
          {showMorePhotos && (
            <div className="gallery-grid gallery-grid-more">
              {moreGallery.map((item, index) => (
                <article className="gallery-card" key={`${item.title}-${index}`}>
                  <img src={item.image} alt={item.title} />
                  <div className="gallery-overlay"><span>{item.title}</span><small>{item.note}</small></div>
                </article>
              ))}
            </div>
          )}
          <button className="outline-button gallery-more-button" onClick={() => setShowMorePhotos(!showMorePhotos)}>
            {showMorePhotos ? "SHOW FEWER PHOTOS" : "VIEW MORE PHOTOS"} <Camera size={15} />
          </button>
         
        </section>

        <section className="service-section" id="service">
          <div className="service-invitation">
            <div className="floral-frame" aria-hidden="true">
              <div className="floral-spray floral-top-left"><span>🌸</span><span>🌿</span><span>🌼</span></div>
              <div className="floral-spray floral-top-right"><span>🌺</span><span>🌿</span><span>🌷</span></div>
              <div className="floral-spray floral-bottom-left"><span>🌷</span><span>🌿</span><span>🌸</span></div>
              <div className="floral-spray floral-bottom-right"><span>🌼</span><span>🌿</span><span>🌺</span></div>
            </div>
            <div className="floating-petals" aria-hidden="true">
              <i>🌸</i><i>🌺</i><i>✿</i><i>🌼</i>
            </div>
            <p className="eyebrow light">A FAMILY INVITATION</p>
            <div className="invitation-ornament"><span /> ✦ <span /></div>
            <h2>Celebration<br />of <em>Life.</em></h2>
            <p className="invitation-intro">
              With love and gratitude, family and friends are invited to come together
              to honour the life of Mrs Joannah Eyimife and celebrate the memories we hold dear.
            </p>
            <div className="invitation-date">
              <CalendarDays size={23} />
              <div><strong>27th, 28th and 29th Of January, 2027 </strong></div>
            
            </div>
            <div className="invitation-venue">
              <MapPin size={22} />
              <div><strong>VENUE AND PROGRAMME</strong><span>Kajola Kabba Kogi State</span></div>
            </div>
            <p className="service-note"></p>

            <div
              className="burial-arrangements"
              style={{
                display: "block",
                width: "min(100%, 480px)",
                maxWidth: "480px",
                margin: "42px auto 0",
                textAlign: "center",
                boxSizing: "border-box",
              }}
            >
              <p className="eyebrow light" style={{ textAlign: "center", width: "100%" }}>ORDER OF EVENTS</p>
              <div
                className="arrangement-list"
                style={{
                  display: "block",
                  width: "100%",
                  maxWidth: "480px",
                  margin: "0 auto",
                  boxSizing: "border-box",
                }}
              >
                {burialArrangements.map((item, index) => (
                  <article className="burial-card invitation-event" key={item.date}>
                    <div className="event-number">0{index + 1}</div>
                    <div className="event-content">
                      <div className="burial-date"><CalendarDays size={18} /><strong>{item.date}</strong></div>
                      <div className="burial-field"><span>ACTIVITY</span><strong>{item.activity}</strong></div>
                      <div className="burial-field"><span>TIME</span><strong>{item.time}</strong></div>
                      <div className="burial-field"><span>LOCATION</span><strong>{item.location}</strong></div>
                      {item.directions ? (
                        <a className="directions-link" href={item.directions} target="_blank" rel="noreferrer"><Navigation size={14} /> GET DIRECTIONS</a>
                      ) : (
                        <span className="directions-pending"><Navigation size={14} /> Directions will be added when venue is confirmed</span>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>
            <div className="invitation-share-wrap">
              <button className="invitation-share-button" type="button" onClick={shareInvitation}>
                <Share2 size={17} />
                {copied ? "INVITATION LINK COPIED" : "SHARE INVITATION"}
              </button>
            </div>
          </div>

          <div className="memorial-keepsake">
            <div className="keepsake-border">
              <p className="keepsake-kicker">IN LOVING MEMORY OF</p>
              <div className="keepsake-flower">✦</div>
              <h3>Mrs Joannah<br /><em>Eyimife</em></h3>
              <div className="keepsake-divider"><span /> ✧ <span /></div>
              <p className="keepsake-dates">Birthdate - 4th November, 2026</p>
              <p className="keepsake-closing">FOREVER LOVED<br />NEVER FORGOTTEN</p>
            </div>
          </div>
        </section>

        <section className="tributes-section section-wrap" id="tributes">
          <div className="section-heading">
            <p className="eyebrow">WORDS FROM THE HEART</p>
            <h2>Messages of <em>love.</em></h2>
            <p>Remembering a life through the words and memories of those who knew her.</p>
          </div>
          <div className="tribute-grid">
            {(showAllTributes ? tributes : tributes.slice(0, 2)).map((item) => (
              <article className="tribute-card" key={item.name}>
                <Quote className="tribute-quote" />
                <p>{item.message}</p>
                <div className="tribute-author"><span>{item.initials}</span><div><strong>{item.name}</strong><small>{item.date}</small></div></div>
              </article>
            ))}
          </div>
          <button className="outline-button" onClick={() => setShowAllTributes(!showAllTributes)}>{showAllTributes ? "SHOW LESS" : "VIEW MORE"}
            <ChevronDown
              size={15}
              style={{
                transform: showAllTributes ? "rotate(180deg)" : "rotate(0deg)",
                transition: "transform 0.3s ease",
              }}
            /></button>
          
        </section>

        <section className="closing">
          <div className="closing-ornament">✦</div>
          <p className="eyebrow light">ALWAYS REMEMBERED</p>
          <h2>Until we meet<br /><em>again.</em></h2>
          <p>May her memory remain a blessing, and may the love she shared continue to unite us.</p>
          <button className="gold-button" onClick={sharePage}><Share2 size={16} /> SHARE HER MEMORIAL</button>
        </section>
      </main>

      <footer className="footer">
        <a className="footer-brand" href="#home">JOANNAH EYIMIFE <span>✦</span> MEMORIAL</a>
        <p>Created with love. Remembered forever.</p>
        <a href="#home" className="back-top">BACK TO TOP ↑</a>
        <small>© {new Date().getFullYear()} Joannah Eyimife Memorial</small>
      </footer>
    </div>
  );
}

export default App;
