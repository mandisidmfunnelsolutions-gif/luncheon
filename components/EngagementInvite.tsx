'use client';

import React, { useEffect, useMemo, useState } from 'react';
import {
  DRESS_SWATCHES,
  GUEST_PRESETS,
  REGISTRY_OPTIONS,
  THEME_CONFIG,
} from '@/lib/theme';

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '';

export default function EngagementInvite() {
  const [envelopeOpening, setEnvelopeOpening] = useState(false);
  const [envelopeHidden, setEnvelopeHidden] = useState(false);
  const [guestParam, setGuestParam] = useState<string | undefined>(undefined);
  const [selectedGuestKey, setSelectedGuestKey] = useState<string>('nomsa');
  const [attending, setAttending] = useState<boolean>(true);
  const [submitted, setSubmitted] = useState(false);
  const [activeSwatchIndex, setActiveSwatchIndex] = useState(0);

  useEffect(() => {
    const guest = new URLSearchParams(window.location.search).get('guest')?.trim();
    if (guest) {
      setGuestParam(guest);
      setSelectedGuestKey('custom');
    }
  }, []);

  const activeGuestName = useMemo(() => {
    if (selectedGuestKey === 'custom' && guestParam) {
      return guestParam;
    }
    return (GUEST_PRESETS[selectedGuestKey] ?? GUEST_PRESETS.nomsa).name;
  }, [selectedGuestKey, guestParam]);

  const handleOpenEnvelope = () => {
    setEnvelopeOpening(true);
    setTimeout(() => setEnvelopeHidden(true), 950);
  };

  const icsHref = useMemo(() => {
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Thabo and Moipone//Lobola Celebration//EN',
      'BEGIN:VEVENT',
      'SUMMARY:Thabo & Moipone — Lobola Celebration',
      'DESCRIPTION:Bright Modern Traditional Lobola Celebration. Time: 12:30 for 13:00.',
      'LOCATION:112 Summerset Estate, Bluehills, Midrand',
      'DTSTART:20270424T103000Z',
      'DTEND:20270424T160000Z',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');
    return `data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}`;
  }, []);

  const whatsappHref = useMemo(() => {
    const statusText = attending ? 'Yes, I will be attending' : 'No, unable to attend';
    const msg = encodeURIComponent(
      `Hi Thabo & Moipone! ${activeGuestName} — Lobola Celebration RSVP: ${statusText}.`
    );
    return `https://wa.me/?text=${msg}`;
  }, [activeGuestName, attending]);

  const registryWhatsappHref = (title: string) =>
    `https://wa.me/?text=${encodeURIComponent(
      `Hi Thabo & Moipone! Regarding your Lobola Celebration Gift Registry (${title}) — we'd love to send a gift.`
    )}`;

  return (
    <main>
      {/* 1. Opening Envelope Reveal */}
      <div
        className={`envelope-overlay ${envelopeHidden ? 'hidden' : ''}`}
        role="dialog"
        aria-label="Lobola Celebration Invitation Reveal"
      >
        <button
          className="skip-reveal"
          type="button"
          onClick={() => setEnvelopeHidden(true)}
        >
          Skip
        </button>
        <div className="envelope-kicker">{THEME_CONFIG.couple.eventTitle}</div>

        <div
          className={`envelope-stage ${envelopeOpening ? 'opening' : ''}`}
          tabIndex={0}
          role="button"
          aria-label="Tap brass wax seal to open invitation"
          onClick={handleOpenEnvelope}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleOpenEnvelope();
            }
          }}
        >
          <div className="envelope-body">
            <div className="envelope-liner">
              <svg viewBox="0 0 400 280" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                <defs>
                  <pattern id="ndebeleLiner" width="60" height="40" patternUnits="userSpaceOnUse">
                    <rect width="60" height="40" fill="#FAF4EC" />
                    <polygon points="30,2 56,20 30,38 4,20" fill="#A8263D" stroke="#1A1615" strokeWidth="1.5" />
                    <polygon points="30,8 48,20 30,32 12,20" fill="#E8742A" stroke="#1A1615" strokeWidth="1.2" />
                    <polygon points="30,13 40,20 30,27 20,20" fill="#E6A825" />
                    <polygon points="30,16.5 35,20 30,23.5 25,20" fill="#5E7438" />
                    <polygon points="0,0 14,0 0,12" fill="#D6378A" />
                    <polygon points="60,0 46,0 60,12" fill="#D6378A" />
                    <polygon points="0,40 14,40 0,28" fill="#5E7438" />
                    <polygon points="60,40 46,40 60,28" fill="#5E7438" />
                  </pattern>
                </defs>
                <rect width="400" height="280" fill="url(#ndebeleLiner)" />
              </svg>
            </div>
            <div className="envelope-card">
              <div className="script-mini">Thabo &amp; Moipone</div>
              <div className="mini-label">{THEME_CONFIG.couple.dateDisplay}</div>
            </div>
            <div className="envelope-pocket" />
            <div className="envelope-flap" />
            <div className="wax-seal">T &amp; M</div>
          </div>
        </div>

        <div className="envelope-guest-tag">
          <span>For</span>
          <strong>{activeGuestName}</strong>
        </div>
        <div className="tap-hint">Tap to Open</div>
      </div>

      {/* Preview Link Switcher */}
      <div className="demo-bar" title="Test how unique single-guest invite links personalize the page">
        <label htmlFor="guestSwitcher">Preview Link:</label>
        <select
          id="guestSwitcher"
          value={selectedGuestKey}
          onChange={(e) => {
            setSelectedGuestKey(e.target.value);
            setAttending(true);
            setSubmitted(false);
          }}
        >
          {guestParam && <option value="custom">?guest={guestParam}</option>}
          <option value="nomsa">?guest=Nomsa Dlamini</option>
          <option value="tshilidzi">?guest=Tshilidzi Makhadzi</option>
          <option value="lerato">?guest=Lerato Mahlangu</option>
          <option value="default">General Guest</option>
        </select>
      </div>

      {/* 2. Editorial Deep Mulberry Hero */}
      <header className="hero" id="top">
        <div
          className="hero-bg"
          aria-hidden="true"
          style={{ backgroundImage: `url('${BASE_PATH}/assets/hero-sunset.jpg')` }}
        />
        <div className="hero-vignette" aria-hidden="true" />

        <div className="hero-inner">
          <div className="hero-top">
            <div className="guest-pill">Welcome, {activeGuestName}</div>
            <div className="hero-kicker">{THEME_CONFIG.couple.eventTitle}</div>
          </div>

          <div className="hero-center">
            <h1 className="couple-names">Thabo &amp; Moipone</h1>
            <p className="hero-subtitle">
              {THEME_CONFIG.couple.dateDisplay} &middot; {THEME_CONFIG.couple.timeDisplay}
            </p>
            <div className="hero-actions">
              <a href="#rsvp" className="btn-primary">RSVP</a>
              <a href="#details" className="btn-outline-light">Event Details</a>
            </div>
          </div>

          <div className="hero-footer-meta">
            <span>{THEME_CONFIG.couple.dateDisplay}</span>
            <span>{THEME_CONFIG.couple.locationDisplay}</span>
            <span>{THEME_CONFIG.couple.hashtag}</span>
          </div>
        </div>
      </header>

      {/* Geometric Decorative Band */}
      <svg className="ndebele-band" viewBox="0 0 1200 22" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <pattern id="ndebeleStripH" width="80" height="22" patternUnits="userSpaceOnUse">
            <rect width="80" height="22" fill="#1A1615" />
            <polygon points="0,22 20,2 40,22" fill="#A8263D" />
            <polygon points="8,22 20,9 32,22" fill="#E8742A" />
            <polygon points="15,22 20,16 25,22" fill="#FAF4EC" />
            <polygon points="40,22 60,2 80,22" fill="#5E7438" />
            <polygon points="48,22 60,9 72,22" fill="#E6A825" />
            <polygon points="55,22 60,16 65,22" fill="#FAF4EC" />
            <polygon points="20,0 40,20 60,0" fill="#D6378A" />
            <polygon points="28,0 40,12 52,0" fill="#FAF4EC" />
          </pattern>
        </defs>
        <rect width="1200" height="22" fill="url(#ndebeleStripH)" />
      </svg>

      {/* 3. Celebration Details Stationery Card */}
      <div className="details-wrapper" id="details">
        <div className="stationery-card">
          <svg className="ndebele-side-strip" viewBox="0 0 22 600" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <pattern id="ndebeleStripV" width="22" height="64" patternUnits="userSpaceOnUse">
                <rect width="22" height="64" fill="#1A1615" />
                <polygon points="0,0 20,16 0,32" fill="#A8263D" />
                <polygon points="0,7 12,16 0,25" fill="#E8742A" />
                <polygon points="22,16 2,32 22,48" fill="#D6378A" />
                <polygon points="22,23 10,32 22,41" fill="#FAF4EC" />
                <polygon points="0,32 20,48 0,64" fill="#5E7438" />
                <polygon points="0,39 12,48 0,57" fill="#E6A825" />
              </pattern>
            </defs>
            <rect width="22" height="600" fill="url(#ndebeleStripV)" />
          </svg>

          <div className="stationery-inner">
            <div className="section-kicker">The Celebration</div>
            <h2 className="section-title">{THEME_CONFIG.couple.eventTitle}</h2>
            <p className="section-lead">Join us as we celebrate love, family, and a joyful new beginning.</p>

            <div className="details-grid">
              <div className="detail-box">
                <div className="detail-icon" aria-hidden="true">&#9734;</div>
                <div>
                  <small>Date</small>
                  <strong>{THEME_CONFIG.couple.dateDisplay}</strong>
                  <span>Saturday afternoon celebration</span>
                </div>
              </div>

              <div className="detail-box">
                <div className="detail-icon" aria-hidden="true">&#9200;</div>
                <div>
                  <small>Time</small>
                  <strong>{THEME_CONFIG.couple.timeDisplay}</strong>
                  <span>Guests seated promptly by 13:00</span>
                </div>
              </div>

              <div className="detail-box">
                <div className="detail-icon" aria-hidden="true">&#9678;</div>
                <div>
                  <small>Location</small>
                  <strong>112 Summerset Estate</strong>
                  <span>Bluehills, Midrand</span>
                </div>
              </div>

              <div className="detail-box">
                <div className="detail-icon" aria-hidden="true">&#10023;</div>
                <div>
                  <small>Theme</small>
                  <strong>{THEME_CONFIG.couple.themeDisplay}</strong>
                  <span>Vibrant traditional &amp; modern attire in our colour palette</span>
                </div>
              </div>
            </div>

            <a className="btn-secondary" href={icsHref} download="Thabo-Moipone-Lobola-Celebration.ics">
              Save the Date (.ics Calendar)
            </a>
          </div>

          <svg className="ndebele-side-strip" viewBox="0 0 22 600" preserveAspectRatio="none" aria-hidden="true">
            <rect width="22" height="600" fill="url(#ndebeleStripV)" />
          </svg>
        </div>
      </div>

      {/* 4. Cinematic Banner */}
      <div
        className="cinematic-banner"
        style={{ backgroundImage: `url('${BASE_PATH}/assets/hands-horizon.jpg')` }}
      >
        <p className="cinematic-quote">&ldquo;Two families woven together in sunset gold, laughter, and legacy.&rdquo;</p>
      </div>

      {/* 5. Theme & Colour Palette */}
      <section className="content-section" id="dresscode">
        <div className="section-header">
          <div className="section-kicker">Dress Code &amp; Colour Palette</div>
          <h2 className="section-title">{THEME_CONFIG.couple.themeDisplay}</h2>
          <p className="section-lead">
            Celebrate in bold, joyful modern traditional attire inspired by our colour palette below. Tap any shade for styling notes.
          </p>
        </div>

        <div className="palette-strip" aria-label="Celebration colour palette">
          {DRESS_SWATCHES.map((swatch, idx) => (
            <button
              key={swatch.name}
              type="button"
              className={`palette-tile ${activeSwatchIndex === idx ? 'active' : ''}`}
              onClick={() => setActiveSwatchIndex(idx)}
            >
              <span className="palette-block" style={{ background: swatch.hex }} />
              <span className="palette-meta">
                <strong>{swatch.name}</strong>
                <small>{swatch.hex}</small>
              </span>
            </button>
          ))}
        </div>

        <div className="swatch-note">
          <strong>{DRESS_SWATCHES[activeSwatchIndex].name}:</strong>{' '}
          {DRESS_SWATCHES[activeSwatchIndex].note}
        </div>
      </section>

      {/* 6. Simple Yes / No RSVP */}
      <section className="content-section rsvp-section" id="rsvp">
        <div className="section-header">
          <div className="section-kicker">Kindly Respond</div>
          <h2 className="section-title">RSVP</h2>
          <p className="section-lead">Let us know if you will be joining us.</p>
        </div>

        <div className="rsvp-shell">
          {!submitted ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
            >
              <div className="household-banner">
                <div>
                  <small>Invited Guest</small>
                  <strong>{activeGuestName}</strong>
                </div>
                <span className="seat-badge">1 Reserved Seat</span>
              </div>

              <div className="guest-row">
                <div className="guest-row-top">
                  <span className="guest-row-name">Will you attend?</span>
                  <div className="attendance-toggle" role="group" aria-label={`RSVP for ${activeGuestName}`}>
                    <button
                      type="button"
                      className={`yes ${attending ? 'active' : ''}`}
                      onClick={() => setAttending(true)}
                    >
                      Yes
                    </button>
                    <button
                      type="button"
                      className={`no ${!attending ? 'active' : ''}`}
                      onClick={() => setAttending(false)}
                    >
                      No
                    </button>
                  </div>
                </div>
              </div>

              <button className="btn-primary rsvp-submit" type="submit">
                Submit RSVP
              </button>
            </form>
          ) : (
            <div className="rsvp-confirmation">
              <img src={`${BASE_PATH}/assets/hands-sunset.jpg`} alt="Thabo and Moipone's hands at sunset" />
              <div className="section-kicker">Response Recorded</div>
              <h3 className="section-title">Thank You!</h3>
              <p className="section-lead">
                {attending
                  ? `We can't wait to celebrate with you, ${activeGuestName}, on ${THEME_CONFIG.couple.dateDisplay}!`
                  : `Thank you for letting us know, ${activeGuestName}—we will miss celebrating with you.`}
              </p>
              <div className="rsvp-confirmation-actions">
                <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-primary">
                  Confirm on WhatsApp
                </a>
                <button type="button" className="btn-secondary" onClick={() => setSubmitted(false)}>
                  Update RSVP
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 7. Gift Registry Panel */}
      <section className="registry-wrapper" id="registry">
        <div className="content-section">
          <div className="section-header">
            <div className="section-kicker">Gifts &amp; Blessings</div>
            <h2 className="section-title">Gift Registry</h2>
            <p className="section-lead">
              Your presence at our Lobola Celebration is the greatest gift. Should you wish to bless our home, here are a few thoughtful ways.
            </p>
          </div>

          <div className="registry-grid">
            {REGISTRY_OPTIONS.map((item) => (
              <article className="registry-card" key={item.title}>
                <small className="registry-tag">{item.subtitle}</small>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
                {item.href ? (
                  <a href={item.href} className="btn-secondary">
                    {item.actionLabel}
                  </a>
                ) : (
                  <a
                    href={registryWhatsappHref(item.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                  >
                    {item.actionLabel}
                  </a>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Couple Gallery */}
      <section className="content-section" id="gallery">
        <div className="section-header">
          <div className="section-kicker">Moments</div>
          <h2 className="section-title">Thabo &amp; Moipone</h2>
        </div>
        <div className="gallery-grid">
          <img src={`${BASE_PATH}/assets/roses-color.jpg`} alt="Thabo and Moipone smiling surrounded by crimson roses" />
          <img src={`${BASE_PATH}/assets/embrace-deck.jpg`} alt="Moipone and Thabo embracing at sunset" />
          <img src={`${BASE_PATH}/assets/bw-ring-shoulder.jpg`} alt="Black and white portrait showcasing the engagement ring" />
          <img src={`${BASE_PATH}/assets/laughing-deck.jpg`} alt="Thabo and Moipone laughing together overlooking the valley" />
          <img src={`${BASE_PATH}/assets/hands-sunset.jpg`} alt="Hands intertwined with engagement ring at sunset" />
          <img src={`${BASE_PATH}/assets/bw-roses.jpg`} alt="Black and white candid moment laughing among roses" />
        </div>
      </section>

      <footer>
        <div className="footer-script">Thabo &amp; Moipone</div>
        <p>
          {THEME_CONFIG.couple.eventTitle} &middot; {THEME_CONFIG.couple.dateDisplay} &middot;{' '}
          {THEME_CONFIG.couple.locationDisplay}
        </p>
      </footer>

      <nav className="mobile-sticky" aria-label="Quick navigation">
        <a href="#details">Details</a>
        <a href="#dresscode">Palette</a>
        <a href="#registry">Registry</a>
        <a href="#rsvp" className="cta">RSVP</a>
      </nav>
    </main>
  );
}
