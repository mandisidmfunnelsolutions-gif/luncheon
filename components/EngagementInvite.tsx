'use client';

import React, { useEffect, useMemo, useState } from 'react';
import {
  DRESS_SWATCHES,
  HOUSEHOLDS,
  Household,
  REGISTRY_OPTIONS,
  SEATING_TABLES,
  SeatingTable,
  THEME_CONFIG,
} from '@/lib/theme';

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '';

export default function EngagementInvite() {
  // Opening envelope reveal state
  const [envelopeOpening, setEnvelopeOpening] = useState(false);
  const [envelopeHidden, setEnvelopeHidden] = useState(false);

  // Active household (supports ?guest= URL param or demo switcher)
  const [guestParam, setGuestParam] = useState<string | undefined>(undefined);
  const [selectedHouseholdKey, setSelectedHouseholdKey] = useState<string>('nomsa-sipho');

  useEffect(() => {
    const guest = new URLSearchParams(window.location.search).get('guest')?.trim();
    if (guest) {
      setGuestParam(guest);
      setSelectedHouseholdKey('custom');
    }
  }, []);

  const activeHousehold: Household = useMemo(() => {
    if (selectedHouseholdKey === 'custom' && guestParam) {
      return {
        id: 'custom',
        label: guestParam,
        members: [guestParam],
      };
    }
    return HOUSEHOLDS[selectedHouseholdKey] ?? HOUSEHOLDS['nomsa-sipho'];
  }, [selectedHouseholdKey, guestParam]);

  // Simplified RSVP state: Yes (true) or No (false) keyed by member name
  const [responses, setResponses] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);

  // Colour palette swatch state
  const [activeSwatchIndex, setActiveSwatchIndex] = useState(0);

  // Simple on-the-day table finder state
  const [seatQuery, setSeatQuery] = useState('');
  const [selectedTable, setSelectedTable] = useState<SeatingTable | null>(null);
  const [matchedGuest, setMatchedGuest] = useState<string | null>(null);

  const isAttending = (name: string): boolean => responses[name] ?? true;

  const setAttendance = (name: string, attending: boolean) => {
    setResponses((prev) => ({
      ...prev,
      [name]: attending,
    }));
  };

  const handleOpenEnvelope = () => {
    setEnvelopeOpening(true);
    setTimeout(() => setEnvelopeHidden(true), 950);
  };

  const attendingMembers = activeHousehold.members.filter((m) => isAttending(m));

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
    const msg = encodeURIComponent(
      `Hi Thabo & Moipone! We've submitted our Lobola Celebration RSVP for ${activeHousehold.label} (${attendingMembers.length} attending).`
    );
    return `https://wa.me/?text=${msg}`;
  }, [activeHousehold.label, attendingMembers.length]);

  const registryWhatsappHref = (title: string) =>
    `https://wa.me/?text=${encodeURIComponent(
      `Hi Thabo & Moipone! Regarding your Lobola Celebration Gift Registry (${title}) — we'd love to send a gift.`
    )}`;

  const handleSeatSearch = (value: string) => {
    setSeatQuery(value);
    const q = value.trim().toLowerCase();
    if (!q) {
      setSelectedTable(null);
      setMatchedGuest(null);
      return;
    }
    for (const table of SEATING_TABLES) {
      const found = table.guests.find((g) => g.toLowerCase().includes(q));
      if (found) {
        setSelectedTable(table);
        setMatchedGuest(found);
        return;
      }
    }
    setSelectedTable(null);
    setMatchedGuest(null);
  };

  return (
    <main>
      {/* 1. Opening Envelope Reveal (concise copy) */}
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
        <div className="envelope-kicker">Lobola Celebration</div>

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
              <div className="mini-label">24 April 2027</div>
            </div>
            <div className="envelope-pocket" />
            <div className="envelope-flap" />
            <div className="wax-seal">T &amp; M</div>
          </div>
        </div>

        <div className="envelope-guest-tag">
          <span>For</span>
          <strong>{activeHousehold.label}</strong>
        </div>
        <div className="tap-hint">Tap to Open</div>
      </div>

      {/* Personalized Guest Link Demo Switcher */}
      <div className="demo-bar" title="Test how unique per-household invite links personalize the page">
        <label htmlFor="guestSwitcher">Preview Link:</label>
        <select
          id="guestSwitcher"
          value={selectedHouseholdKey}
          onChange={(e) => {
            setSelectedHouseholdKey(e.target.value);
            setSubmitted(false);
          }}
        >
          {guestParam && <option value="custom">?guest={guestParam}</option>}
          <option value="nomsa-sipho">?guest=Nomsa &amp; Sipho (2 seats)</option>
          <option value="makhadzi-family">?guest=The Makhadzi Family (3 seats)</option>
          <option value="lerato">?guest=Lerato Mahlangu (1 seat)</option>
          <option value="default">General Guest (2 seats)</option>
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
            <div className="guest-pill">Welcome, {activeHousehold.label}</div>
            <div className="hero-kicker">Lobola Celebration</div>
          </div>

          <div className="hero-center">
            <h1 className="couple-names">Thabo &amp; Moipone</h1>
            <p className="hero-subtitle">24 April 2027 &middot; 12:30 for 13:00</p>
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
            <h2 className="section-title">Lobola Celebration</h2>
            <p className="section-lead">Join us as we celebrate love, family, and a joyful new beginning.</p>

            <div className="details-grid">
              <div className="detail-box">
                <div className="detail-icon" aria-hidden="true">&#9734;</div>
                <div>
                  <small>Date</small>
                  <strong>24 April 2027</strong>
                  <span>Saturday afternoon celebration</span>
                </div>
              </div>

              <div className="detail-box">
                <div className="detail-icon" aria-hidden="true">&#9200;</div>
                <div>
                  <small>Time</small>
                  <strong>12:30 for 13:00</strong>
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
                  <strong>Bright Modern Traditional</strong>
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

      {/* 4. Cinematic Reaching-Hands Divider */}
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
          <h2 className="section-title">Bright Modern Traditional</h2>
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
      <section className="content-section" id="rsvp" style={{ paddingTop: 10 }}>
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
                  <small>Invited Household</small>
                  <strong>{activeHousehold.label}</strong>
                </div>
                <span className="seat-badge">
                  {activeHousehold.members.length}{' '}
                  {activeHousehold.members.length === 1 ? 'Seat' : 'Seats'}
                </span>
              </div>

              {activeHousehold.members.map((member) => {
                const attending = isAttending(member);
                return (
                  <div className="guest-row" key={member}>
                    <div className="guest-row-top" style={{ marginBottom: 0 }}>
                      <span className="guest-row-name">{member}</span>
                      <div className="attendance-toggle" role="group" aria-label={`RSVP for ${member}`}>
                        <button
                          type="button"
                          className={`yes ${attending ? 'active' : ''}`}
                          onClick={() => setAttendance(member, true)}
                        >
                          Yes
                        </button>
                        <button
                          type="button"
                          className={`no ${!attending ? 'active' : ''}`}
                          onClick={() => setAttendance(member, false)}
                        >
                          No
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}

              <button className="btn-primary" type="submit" style={{ width: '100%', marginTop: 10 }}>
                Submit RSVP
              </button>
            </form>
          ) : (
            <div className="rsvp-confirmation">
              <img src={`${BASE_PATH}/assets/hands-sunset.jpg`} alt="Thabo and Moipone's hands at sunset" />
              <div className="section-kicker">Response Recorded</div>
              <h3 className="section-title" style={{ fontSize: '2rem' }}>Thank You!</h3>
              <p className="section-lead" style={{ marginBottom: 22 }}>
                {attendingMembers.length > 0
                  ? `We can't wait to celebrate with ${attendingMembers.join(' & ')} on 24 April 2027!`
                  : 'Thank you for letting us know—we will miss celebrating with you.'}
              </p>
              <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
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
        <div className="content-section" style={{ paddingTop: 0, paddingBottom: 0 }}>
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

      {/* 8. Simpler On-the-Day Table Finder */}
      <section className="nfc-section" id="seating">
        <div className="nfc-container" style={{ maxWidth: 680 }}>
          <div className="section-header" style={{ marginBottom: 32 }}>
            <div className="section-kicker">On The Day</div>
            <h2 className="section-title">Find Your Table</h2>
            <p className="section-lead">
              Enter your name below to see your table number for the day.
            </p>
          </div>

          <div className="nfc-search-panel">
            <input
              type="search"
              className="nfc-input"
              value={seatQuery}
              onChange={(e) => handleSeatSearch(e.target.value)}
              placeholder="Search your name (e.g. Nomsa, Lerato, Kabelo)..."
              aria-label="Search your name to find your table"
            />

            <div className="sample-chips" aria-label="Quick table preview">
              {SEATING_TABLES.map((t) => (
                <button
                  key={t.table}
                  type="button"
                  className={`sample-chip ${selectedTable?.table === t.table ? 'active' : ''}`}
                  onClick={() => {
                    setSelectedTable(t);
                    setMatchedGuest(null);
                  }}
                >
                  {t.name}
                </button>
              ))}
            </div>

            <div className="seat-result">
              {selectedTable ? (
                <>
                  <small>{matchedGuest ? `Welcome, ${matchedGuest}` : 'Selected Table'}</small>
                  <h4>{selectedTable.name}</h4>
                  <p style={{ fontSize: '0.9rem', color: 'var(--color-ink-muted)' }}>
                    <strong>Seated together:</strong> {selectedTable.guests.join(', ')}
                  </p>
                </>
              ) : seatQuery.trim() ? (
                <>
                  <small>Not Found</small>
                  <h4>Try Another Spelling</h4>
                  <p style={{ fontSize: '0.88rem', color: 'var(--color-ink-muted)' }}>
                    Search your first or last name, or tap a table above.
                  </p>
                </>
              ) : (
                <>
                  <small>Ready for 24 April 2027</small>
                  <h4>Type Your Name Above</h4>
                  <p style={{ fontSize: '0.9rem', color: 'var(--color-ink-muted)' }}>
                    Your table assignment will appear here instantly.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 9. Couple Gallery (All Pictures Preserved) */}
      <section className="content-section" id="gallery">
        <div className="section-header">
          <div className="section-kicker">Moments</div>
          <h2 className="section-title">Thabo &amp; Moipone</h2>
        </div>
        <div className="gallery-grid gallery-grid-six">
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
        <p>Lobola Celebration &middot; 24 April 2027 &middot; 112 Summerset Estate, Bluehills, Midrand</p>
      </footer>

      <nav className="mobile-sticky" aria-label="Quick navigation">
        <a href="#details">Details</a>
        <a href="#registry">Registry</a>
        <a href="#seating">Table</a>
        <a href="#rsvp" className="cta">RSVP</a>
      </nav>
    </main>
  );
}
