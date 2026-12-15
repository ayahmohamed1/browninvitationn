import { Fragment, useEffect, useRef, useState } from 'react'
import './App.css'
import { createUnsealedEnvelopeTexture } from './envelopeTextures'

const invitation = {
  nameOne: 'علي سليمان',
  nameTwo: 'ريم عابد',
  bismillah: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
  verse:
    '﴿ وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنْفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ۚ إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِّقَوْمٍ يَتَفَكَّرُونَ ﴾',
  decree: 'وذلك بمشيئة الله تعالى',
  day: 'السبت',
  date: '16/1/2027',
  time: '1:00pm',
  venue: 'مسجد الشرطة',
  location: 'بالتجمع الخامس',
}

const verseWordInterval = 847
const versePhrasePause = 100
const verseLines = [
  {
    startDelay: 6000,
    words: ['﴿ وَمِنْ', 'آيَاتِهِ', 'أَنْ', 'خَلَقَ', 'لَكُم', 'مِّنْ', 'أَنْفُسِكُمْ'],
  },
  {
    startDelay: 6000 + 7 * verseWordInterval + versePhrasePause,
    words: ['أَزْوَاجًا', 'لِّتَسْكُنُوا', 'إِلَيْهَا', 'وَجَعَلَ', 'بَيْنَكُم', 'مَّوَدَّةً', 'وَرَحْمَةً'],
  },
  {
    startDelay: 6000 + 14 * verseWordInterval + 2 * versePhrasePause,
    words: ['إِنَّ', 'فِي', 'ذَٰلِكَ', 'لَآيَاتٍ', 'لِّقَوْمٍ', 'يَتَفَكَّرُونَ ﴾'],
  },
]

function App() {
  const [opening, setOpening] = useState(false)
  const [opened, setOpened] = useState(false)
  const [unsealedUrl, setUnsealedUrl] = useState('/open.jpg')
  const soundRef = useRef(null)

  useEffect(() => {
    let active = true
    createUnsealedEnvelopeTexture('/open.jpg').then((url) => {
      if (active) setUnsealedUrl(url)
    })
    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    if (!opening) return
    const duration = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 0
      : 4400
    const timer = window.setTimeout(() => setOpened(true), duration)
    return () => window.clearTimeout(timer)
  }, [opening])

  useEffect(() => {
    if (!opened || !soundRef.current) return

    soundRef.current.currentTime = 0
    soundRef.current.play().catch((error) => {
      console.warn('Could not play invitation sound:', error)
    })
  }, [opened])

  const openInvitation = () => {
    if (!opening) {
      soundRef.current = new Audio('/sound.mp3')
      soundRef.current.preload = 'auto'
      soundRef.current.load()
      setOpening(true)
    }
  }

  return (
    <main className={`invitation ${opening ? 'is-opening' : ''} ${opened ? 'is-open' : ''}`}>
      <section className="invite-page" aria-label="دعوة زفاف علي وريم">
        <div className="invitation-card">
          <div className="card-line card-line-top" />
          <header className="ceremony-header">
            <img className={`letters-mark ${opening || opened ? 'is-visible' : ''}`} src="/letters.png" alt="" />
          </header>
          <div className="quran-section" dir="rtl">
            <p className="bismillah reveal-item" style={{ '--delay': '4700ms' }}>{invitation.bismillah}</p>
            {verseLines.map(({ startDelay, words }) => (
              <p className="quran-line" key={words.join(' ')}>
                {words.map((word, index) => (
                  <Fragment key={word}>
                    <span
                      className="verse-word"
                      style={{ '--delay': `${startDelay + index * verseWordInterval}ms` }}
                    >
                      {word}
                    </span>
                    {index < words.length - 1 ? ' ' : null}
                  </Fragment>
                ))}
              </p>
            ))}
          </div>
          <section className="names-section" dir="rtl">
            <h2 className="katb-ketab-title reveal-item" style={{ '--delay': '22900ms' }}>
              كتب كتاب
            </h2>
            <div className="couple-names" dir="rtl">
              <h1 className="couple-name name-one reveal-item" style={{ '--delay': '24500ms' }}>{invitation.nameOne}</h1>
              <span className="name-ring">
                <img src="/ring.png" alt="دبلتا زواج" />
              </span>
              <h1 className="couple-name name-two reveal-item" style={{ '--delay': '27000ms' }}>{invitation.nameTwo}</h1>
            </div>
            <p className="decree reveal-item" style={{ '--delay': '28500ms' }}>{invitation.decree}</p>
          </section>
          <div className="event-details" dir="rtl">
            <div className="event-detail reveal-item" style={{ '--delay': '30000ms' }}>
              <span className="event-sticker location-sticker" aria-hidden="true">
                <svg viewBox="0 0 64 64">
                  <path d="M32 5C20.4 5 11 14.4 11 26c0 15.5 21 33 21 33s21-17.5 21-33C53 14.4 43.6 5 32 5Z" />
                  <circle cx="32" cy="26" r="8" />
                </svg>
              </span>
              <p className="venue">{invitation.venue}</p>
              <p className="location">{invitation.location}</p>
            </div>
            <div className="event-detail reveal-item" style={{ '--delay': '30950ms' }}>
              <span className="event-sticker clock-sticker" aria-hidden="true">
                <svg viewBox="0 0 64 64">
                  <circle cx="32" cy="32" r="24" />
                  <circle cx="32" cy="32" r="3" />
                  <path d="M32 32V16M32 32l13 8" />
                  {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle) => (
                    <line
                      key={angle}
                      x1="32"
                      y1="10"
                      x2="32"
                      y2="14"
                      transform={`rotate(${angle} 32 32)`}
                    />
                  ))}
                </svg>
              </span>
              <p className="time">{invitation.time}</p>
            </div>
            <div className="event-detail reveal-item" style={{ '--delay': '31900ms' }}>
              <span className="event-sticker calendar-sticker" aria-hidden="true">
                <svg viewBox="0 0 64 64">
                  <rect x="9" y="13" width="46" height="42" rx="4" />
                  <path d="M9 24h46M18 8v10M46 8v10" />
                  {[21, 32, 43].flatMap((y) =>
                    [16, 27, 38, 49].map((x) => (
                      <rect key={`${x}-${y}`} x={x} y={y} width="6" height="6" rx="1" />
                    ))
                  )}
                </svg>
              </span>
              <p className="day">{invitation.day}</p>
              <p className="date">{invitation.date}</p>
            </div>
          </div>
          <div className="card-line card-line-bottom" />
        </div>
      </section>

      {!opened && (
        <button
          className={`envelope ${opening ? 'is-opening' : ''}`}
          style={{ '--unsealed-bg': `url("${unsealedUrl}")` }}
          type="button"
          onClick={openInvitation}
          aria-label="افتح دعوة علي وريم"
          disabled={opening}
        >
          <span className="flap flap-bottom">
            <span className="flap-surface" />
          </span>
          <span className="flap flap-top">
            <span className="flap-surface" />
          </span>
          <span className="flap flap-right">
            <span className="flap-surface" />
          </span>
          <span className="flap flap-left">
            <span className="flap-surface" />
          </span>
          {!opening && (
            <span className="open-hint">
              <span>افتح الدعوة</span>
            </span>
          )}
        </button>
      )}
    </main>
  )
}

export default App
