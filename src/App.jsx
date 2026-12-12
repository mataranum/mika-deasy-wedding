import Heart from './components/primitives/Heart'
import { useState, useRef, useEffect } from 'react'
import './App.css'
import coverCouple from './assets/cover-couple.png'
import coupleSitting from './assets/couple-sitting.png'
import groom from './assets/groom.png'
import bride from './assets/bride.png'
import danceCouple from './assets/dance-couple.png'
import { CalendarDays, Clock3, MapPin } from 'lucide-react'
import mataRanum from './assets/mata-ranum.png'
import PrayersWishes from './components/PrayersWishes'
import Countdown from './components/Countdown'
export default function App() {
const [showGift, setShowGift] = useState(false)
const [copiedAccount, setCopiedAccount] = useState('')
const [giftClosing, setGiftClosing] = useState(false)
  const audioRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const handleOpenInvitation = () => {
  setIsOpening(true)

setTimeout(() => {
  setIsOpen(true)
}, 900)

  if (audioRef.current) {
    audioRef.current.volume = 0.4
    audioRef.current.play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false))
  }
} 
const toggleMusic = async () => {
  if (!audioRef.current) return

  if (audioRef.current.paused) {
    try {
      await audioRef.current.play()
      setIsPlaying(true)
    } catch {
      setIsPlaying(false)
    }
  } else {
    audioRef.current.pause()
    setIsPlaying(false)
  }
}
  const [isOpen, setIsOpen] = useState(false)
  useEffect(() => {
  if (!isOpen) return

  const sections = document.querySelectorAll(
  '.invitation > section, .invitation > footer, .couple-reveal, .invitation [data-reveal]'
)

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
  if (entry.isIntersecting) {
    entry.target.classList.add('is-visible')
  } else {
    entry.target.classList.remove('is-visible')
  }
})
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    }
  )

  sections.forEach((section) => {
    section.classList.add('reveal-section')
    observer.observe(section)
  })

  return () => observer.disconnect()
}, [isOpen])
  const [isOpening, setIsOpening] = useState(false)

  return (
    <>
    <audio
       ref={audioRef}
  src="/music/sample%201.mp3"
  loop
  preload="auto"

/>
    <main className="wedding">

      {!isOpen ? (
        <section className={`cover ${isOpening ? 'cover--opening' : ''}`}>
          <div className="cover__content">
            <p className="cover__eyebrow">
              you're invited to our traditional wedding
            </p>

            <h1 className="cover__names">
  <span className="name-first">Mika</span>
  <span className="name-amp">&</span>
  <span className="name-second">Deasy</span>
</h1>

<img
  src={coverCouple}
  alt="Ilustrasi Mika dan Deasy"
  className="cover__illustration"
/>

            <div className="cover__line"></div>

            <p className="cover__date">
              Dear honoured guest
            </p>

            <p className="cover__intro">
              We joyfully invite you to celebrate
              our special day.
            </p>

            <button
              className="cover__button"
              onClick={handleOpenInvitation}
            >
              Buka Undangan
            </button>
          </div>
        </section>
            ) : (
        <div className="invitation">

          {/* Identitas Pengantin */}
          <section className="invitation__hero">
  <p className="welcome__eyebrow" data-reveal>
    WITH GRATEFUL HEARTS
  </p>

  <div className="welcome__visual" data-reveal>
  <img
    src={coupleSitting}
    alt="Ilustrasi Mika dan Deasy duduk bersama"
    className="welcome__illustration"
  />

  <div className="welcome__hearts">
    <Heart size={22} className="floating-heart heart-one" />
    <Heart size={15} className="floating-heart heart-two" />
    <Heart size={18} className="floating-heart heart-three" />
  </div>
</div>

  <p className="welcome__message" data-reveal>
    Dengan penuh syukur kepada Tuhan,
    kami mengundang Bapak/Ibu/Saudara/i
    untuk hadir dan memberikan doa restu
    pada acara pernikahan adat kami.
  </p>


</section>

{/* Profil Pengantin */}
<section className="invitation__couple">
  <p className="couple__eyebrow">TWO PEOPLE, ONE STORY</p>
  <h2 className="couple__title">The Couple</h2>

  <div className="couple__profile couple__groom couple-reveal couple-reveal--left">
    
    <span className="couple__art-label">the one</span> 
    <img src={groom} alt="Mika" />
      <Heart size={58} className="profile-heart profile-heart--groom" />
    <h3>Mika Stepi Raca, S.Pi</h3>
    <p className="couple__relation">anak pertama dari</p>
    <p className="couple__parents">
      Bapak Rafles C. Kapuas & Ibu Cermawati K. Pahawai
    </p>
  </div>
  <div className="couple__separator">&</div>

  <div className="couple__profile couple__bride couple-reveal couple-reveal--right">
  <span className="couple__art-label">the beauty</span> 
  <img src={bride} alt="Deasy" />
    <Heart size={58} className="profile-heart profile-heart--bride" />
    <h3>Bdn. Deasy Riliani, S.S.T. Keb</h3>
    <p className="couple__relation">anak pertama dari</p>
    <p className="couple__parents">
      Bapak Sukrian Hamzah & Ibu Noorliani W. Nyakai (Almh)
    </p>
  </div>
</section>

    

{/* Detail Acara */}
<section className="invitation__event">
  <p className="event__eyebrow" data-reveal>details of our big day</p>

  <h2 className="event__title" data-reveal>
    Date
    <br />
    & Venue
  </h2>

  <div className="event__details">
    <div className="event__row" data-reveal>
      <span className="event__icon">
  <CalendarDays size={34} strokeWidth={1.5} />
</span>
      <p>KAMIS, 17 DESEMBER 2026</p>
    </div>

   <Countdown /> 
    <div className="event__row" data-reveal>
      <span className="event__icon">
  <Clock3 size={34} strokeWidth={1.5} />
</span>
      <p>08.00 WIB – SELESAI</p>
    </div>

    <div className="event__location">
      <div className="event__row" data-reveal>
        <span className="event__icon">
  <MapPin size={36} strokeWidth={1.5} />
</span>
        <p>RUMAH BPK. CANDRA SIO</p>
      </div>
      <p className="event__address" data-reveal>
        RT. 01 Kel. Tapin Bini,<br />
        Kec. Lamandau
      </p>
    </div>
  </div>
<a
  className="event__map"
  data-reveal
  href="https://maps.app.goo.gl/91E4zWwR9rNSgDnu6"
  target="_blank"
  rel="noopener noreferrer"
>
  <MapPin size={15} strokeWidth={1.7} />
  OPEN MAP
</a>
</section>



    {/* Doa dan Ucapan */}
<PrayersWishes />

    {/* Kirim Hadiah */}
<section className="invitation__gift">
  <h2>Wedding Gift</h2>
  <p>
    
    Doa dan kehadiran Anda adalah hadiah terindah.
    Namun, jika ingin memberikan tanda kasih, dapat melalui:
  </p>

 
<button
  type="button"
  className="gift__reveal"
  onClick={() => {
  if (showGift) {
    setGiftClosing(true)
    setTimeout(() => {
      setShowGift(false)
      setGiftClosing(false)
    }, 650)
  } else {
    setShowGift(true)
  }
}}
>
  {showGift ? 'KLIK DISINI' : 'KLIK DISINI'}
</button>

{showGift && (
  <div className={`gift-cards ${giftClosing ? 'is-closing' : ''}`}>
  
<div className="atm-card">
  <div className="atm-card__logo">BRI</div>
  <div className="atm-card__chip">
    <span></span>
  </div>
  <p className="atm-card__number">455001016945530</p>
  <p className="atm-card__name">DEASY RILIANI</p>
  <button
    type="button"
    className="atm-card__copy"
    onClick={async () => {
  await navigator.clipboard.writeText('455001016945530')
setCopiedAccount('deasy')
  setTimeout(() => setCopiedAccount(''), 2000)
}}
  >
    {copiedAccount === 'deasy' ? 'Tersalin ✓' : 'Copy'}
  </button>
</div>

<div className="atm-card">
  <div className="atm-card__logo">BRI</div>
  <div className="atm-card__chip">
    <span></span>
  </div>
  <p className="atm-card__number">455001041479538</p>
  <p className="atm-card__name">MIKA STEPI RACA</p>
  <button
    type="button"
    className="atm-card__copy"
    onClick={async () => {
  await navigator.clipboard.writeText('455001041479538')
  setCopiedAccount('mika')
  setTimeout(() => setCopiedAccount(''), 2000)
}}
  >
    {copiedAccount === 'mika' ? 'Tersalin ✓' : 'Copy'}
  </button>
</div>

</div>
)}

</section>

    <footer className="invitation__footer">
  <img
    src={danceCouple}
    alt="Ilustrasi pengantin menari"
    className="footer__illustration"
  />

  <p className="footer__message">
    Thank you for being part of our story.
    See you on the big day!
  </p>

  <h2 className="footer__names">
    Mika <span>&</span> Deasy
  </h2>

  <div className="footer__credit">
  <span>Powered by</span>
  <img src={mataRanum} alt="Mata Ranum Logo" />
  <strong>mata.ranum</strong>
</div>
</footer>

  </div>
)}
{isOpen && (
  <button
    type="button"
    className="music-toggle"
    onClick={toggleMusic}
    aria-label={isPlaying ? 'Pause music' : 'Play music'}
  >
    {isPlaying ? '♫' : '♪'}
  </button>
)}   
 </main>
    </>
  )
}
