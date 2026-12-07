'use client';

import React, { useEffect, useMemo, useState } from 'react';
import {
  DIETARY_OPTIONS,
  DRESS_SWATCHES,
  HOUSEHOLDS,
  Household,
  SEATING_TABLES,
  SeatingTable,
} from '@/lib/theme';

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '';

interface MemberResponse {
  attending: boolean;
  dietary: string[];
}

export default function EngagementInvite() {
  // Envelope reveal state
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

  // RSVP state keyed by member name
  const [responses, setResponses] = useState<Record<string, MemberResponse>>({});
  const [allergyNotes, setAllergyNotes] = useState('');
  const [songRequest, setSongRequest] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // Dress code swatch state
  const [activeSwatchIndex, setActiveSwatchIndex] = useState(0);

  // NFC seating plan demo state
  const [seatQuery, setSeatQuery] = useState('');
  const [selectedTable, setSelectedTable] = useState<SeatingTable | null>(null);
  const [matchedGuest, setMatchedGuest] = useState<string | null>(null);

  const getMemberState = (name: string): MemberResponse =>
    responses[name] ?? { attending: true, dietary: ['No Restrictions'] };

  const setAttendance = (name: string, attending: boolean) => {
    setResponses((prev) => ({
      ...prev,
      [name]: { ...getMemberState(name), attending },
    }));
  };

  const toggleDietary = (name: string, option: string) => {
    const current = getMemberState(name).dietary;
    let next: string[];
    if (option === 'No Restrictions') {
      next = ['No Restrictions'];
    } else {
      const withoutNone = current.filter((d) => d !== 'No Restrictions');
      next = withoutNone.includes(option)
        ? withoutNone.filter((d) => d !== option)
        : [...withoutNone, option];
      if (next.length === 0) next = ['No Restrictions'];
    }
    setResponses((prev) => ({
      ...prev,
      [name]: { ...getMemberState(name), dietary: next },
    }));
  };

  const handleOpenEnvelope = () => {
    setEnvelopeOpening(true);
    setTimeout(() => setEnvelopeHidden(true), 950);
  };

  const attendingMembers = activeHousehold.members.filter(
    (m) => getMemberState(m).attending
  );

  const icsHref = useMemo(() => {
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Thabo and Moipone//Engagement Luncheon//EN',
      'BEGIN:VEVENT',
      'SUMMARY:Thabo & Moipone — Engagement Luncheon',
      'DESCRIPTION:A celebration of love and culture (AmaNdebele x VhaVenda). Final date and venue details to follow.',
      'LOCATION:Johannesburg / Midrand (TBC)',
      'DTSTART:20270426T100000Z',
      'DTEND:20270426T150000Z',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');
    return `data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}`;
  }, []);

  const whatsappHref = useMemo(() => {
    const msg = encodeURIComponent(
      `Hi Thabo & Moipone! We've just submitted our Engagement Luncheon RSVP for ${activeHousehold.label} (${attendingMembers.length} attending). Can't wait to celebrate with you!`
    );
    return `https://wa.me/?text=${msg}`;
  }, [activeHousehold.label, attendingMembers.length]);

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
      {/* 1. Interactive Envelope & Brass Wax-Seal Reveal */}
      <div
        className={`envelope-overlay ${envelopeHidden ? 'hidden' : ''}`}
        role="dialog"
        aria-label="Engagement Luncheon Invitation Reveal"
      >
        <button
          className="skip-reveal"
          type="button"
          onClick={() => setEnvelopeHidden(true)}
        >
          Skip Reveal
        </button>
        <div className="envelope-kicker">AmaNdebele &times; VhaVenda &middot; Engagement Luncheon</div>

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
              <div className="mini-label">Engagement Luncheon</div>
            </div>
            <div className="envelope-pocket" />
            <div className="envelope-flap" />
            <div className="wax-seal">T &amp; M</div>
          </div>
        </div>

        <div className="envelope-guest-tag">
          <span>Prepared Exclusively For</span>
          <strong>{activeHousehold.label}</strong>
        </div>
        <div className="tap-hint">Tap the Brass Seal to Open</div>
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
            <div className="hero-kicker">Together With Their Families &middot; Engagement Luncheon</div>
          </div>

          <div className="hero-center">
            <h1 className="couple-names">Thabo &amp; Moipone</h1>
            <p className="hero-subtitle">A celebration of love, family &amp; heritage</p>
            <div className="hero-actions">
              <a href="#rsvp" className="btn-primary">Confirm Attendance</a>
              <a href="#seating" className="btn-outline-light">NFC Seating Demo</a>
            </div>
          </div>

          <div className="hero-footer-meta">
            <span>AmaNdebele &times; VhaVenda Union</span>
            <span>Date &amp; Venue To Be Confirmed</span>
            <span>#ThaboAndMoipone</span>
          </div>
        </div>
      </header>

      {/* AmaNdebele Stepped-Diamond Band */}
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

      {/* 3. Two Cultures, One Celebration */}
      <section className="content-section" id="story">
        <div className="section-header">
          <div className="section-kicker">Two Cultures &middot; One Celebration</div>
          <h2 className="section-title">Honoring Where We Come From</h2>
          <svg className="venda-divider" viewBox="0 0 360 18" aria-hidden="true">
            <defs>
              <pattern id="vendaWeave" width="24" height="18" patternUnits="userSpaceOnUse">
                <rect width="24" height="18" fill="#FAF4EC" />
                <polyline points="0,14 6,4 12,14 18,4 24,14" fill="none" stroke="#1A1615" strokeWidth="2.2" />
                <polyline points="0,9 6,16 12,9 18,16 24,9" fill="none" stroke="#D8B88C" strokeWidth="2.2" />
                <line x1="12" y1="2" x2="12" y2="16" stroke="#C93322" strokeWidth="1.4" />
              </pattern>
            </defs>
            <rect x="0" y="1" width="360" height="16" rx="8" fill="url(#vendaWeave)" stroke="#C69C53" strokeWidth="1" />
          </svg>
          <p className="section-lead">
            Before the wedding celebrations unfold, we are gathering our dearest family and friends for an intimate afternoon luncheon uniting AmaNdebele artistry and VhaVenda warmth.
          </p>
        </div>

        <div className="culture-grid">
          <article className="culture-card">
            <img className="culture-card-img" src={`${BASE_PATH}/assets/ndebele-cloth.jpg`} alt="AmaNdebele heritage cloth featuring architectural beadwork geometry and burnished brass idzilla accents" />
            <div className="culture-card-body">
              <span className="heritage-tag ndebele">Bride&apos;s Heritage &middot; AmaNdebele</span>
              <h3>Moipone</h3>
              <p>
                Inspired by the architectural symmetry of AmaNdebele beadwork, stepped-diamond framing, and the luminous gleam of burnished brass <em>idzilla</em> rings—bringing bold joy and timeless craft to our table.
              </p>
            </div>
          </article>

          <article className="culture-card">
            <img className="culture-card-img" src={`${BASE_PATH}/assets/venda-cloth.jpg`} alt="VhaVenda Minwenda heritage striped cloth with woven mufaro basketry motif" />
            <div className="culture-card-body">
              <span className="heritage-tag venda">Groom&apos;s Heritage &middot; VhaVenda</span>
              <h3>Thabo</h3>
              <p>
                Rooted in VhaVenda grace, intricate woven basketry rhythms, vibrant <em>Minwenda</em> artistry, and the spirit of welcoming two families together in celebration, music, and gratitude.
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* 4. Luncheon Details Stationery Card */}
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
            <div className="section-kicker">The Details</div>
            <h2 className="section-title">Engagement Luncheon</h2>
            <p className="section-lead">An afternoon of sunset florals, fine dining, heartfelt toasts, and music.</p>

            <div className="details-grid">
              <div className="detail-box">
                <div className="detail-icon" aria-hidden="true">&#9734;</div>
                <div>
                  <small>Date &amp; Arrival</small>
                  <strong>Date To Be Confirmed</strong>
                  <span>Welcome drinks followed by seated luncheon</span>
                </div>
              </div>

              <div className="detail-box">
                <div className="detail-icon" aria-hidden="true">&#9678;</div>
                <div>
                  <small>Venue</small>
                  <strong>Venue To Be Confirmed</strong>
                  <span>Johannesburg / Midrand &middot; Pin shared upon confirmation</span>
                </div>
              </div>

              <div className="detail-box">
                <div className="detail-icon" aria-hidden="true">&#10023;</div>
                <div>
                  <small>Dress Code</small>
                  <strong>Sunset Botanical Elegance</strong>
                  <span>Elegant Traditional or Formal in our coral, berry &amp; warm sunset palette</span>
                </div>
              </div>

              <div className="detail-box">
                <div className="detail-icon" aria-hidden="true">&#9834;</div>
                <div>
                  <small>Dining &amp; Toasts</small>
                  <strong>Three-Course Garden Luncheon</strong>
                  <span>Please share individual dietary &amp; allergy needs below</span>
                </div>
              </div>
            </div>

            <a className="btn-secondary" href={icsHref} download="Thabo-Moipone-Engagement-Luncheon.ics">
              Save the Date (.ics Calendar)
            </a>
          </div>

          <svg className="ndebele-side-strip" viewBox="0 0 22 600" preserveAspectRatio="none" aria-hidden="true">
            <rect width="22" height="600" fill="url(#ndebeleStripV)" />
          </svg>
        </div>
      </div>

      {/* 5. Cinematic Reaching-Hands Divider */}
      <div
        className="cinematic-banner"
        style={{ backgroundImage: `url('${BASE_PATH}/assets/hands-horizon.jpg')` }}
      >
        <p className="cinematic-quote">&ldquo;Two families woven together in sunset gold, laughter, and legacy.&rdquo;</p>
      </div>

      {/* 6. Interactive Dress Code Lookbook */}
      <section className="content-section" id="dresscode">
        <div className="section-header">
          <div className="section-kicker">Attire Inspiration</div>
          <h2 className="section-title">Sunset Botanical Palette</h2>
          <p className="section-lead">
            Tap any swatch below for styling guidance—traditional AmaNdebele or VhaVenda attire and modern formal silhouettes are equally celebrated.
          </p>
        </div>

        <div className="swatch-grid">
          {DRESS_SWATCHES.map((swatch, idx) => (
            <button
              key={swatch.name}
              type="button"
              className={`swatch-btn ${activeSwatchIndex === idx ? 'active' : ''}`}
              onClick={() => setActiveSwatchIndex(idx)}
            >
              <span className="swatch-dot" style={{ background: swatch.hex }} />
              {swatch.name}
            </button>
          ))}
        </div>

        <div className="swatch-note">{DRESS_SWATCHES[activeSwatchIndex].note}</div>
      </section>

      {/* 7. Household-Locked Interactive RSVP */}
      <section className="content-section" id="rsvp" style={{ paddingTop: 10 }}>
        <div className="section-header">
          <div className="section-kicker">Kindly Respond</div>
          <h2 className="section-title">Reserve Your Seats</h2>
          <p className="section-lead">Your personalized invitation is linked directly to your reserved household seats below.</p>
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
                  {activeHousehold.members.length} Reserved{' '}
                  {activeHousehold.members.length === 1 ? 'Seat' : 'Seats'}
                </span>
              </div>

              {activeHousehold.members.map((member) => {
                const state = getMemberState(member);
                return (
                  <div className="guest-row" key={member}>
                    <div className="guest-row-top">
                      <span className="guest-row-name">{member}</span>
                      <div className="attendance-toggle" role="group" aria-label={`Attendance for ${member}`}>
                        <button
                          type="button"
                          className={`yes ${state.attending ? 'active' : ''}`}
                          onClick={() => setAttendance(member, true)}
                        >
                          Joyfully Accepts
                        </button>
                        <button
                          type="button"
                          className={`no ${!state.attending ? 'active' : ''}`}
                          onClick={() => setAttendance(member, false)}
                        >
                          Regretfully Declines
                        </button>
                      </div>
                    </div>

                    <div className="diet-chips" aria-label={`Dietary preferences for ${member}`}>
                      {DIETARY_OPTIONS.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          className={`diet-chip ${state.dietary.includes(opt) ? 'selected' : ''}`}
                          onClick={() => toggleDietary(member, opt)}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}

              <div className="form-field">
                <label htmlFor="allergyNotes">Severe Allergies or Additional Notes</label>
                <input
                  id="allergyNotes"
                  type="text"
                  value={allergyNotes}
                  onChange={(e) => setAllergyNotes(e.target.value)}
                  placeholder="e.g., Severe peanut allergy (anaphylactic) or high chair needed"
                />
              </div>

              <div className="form-field">
                <label htmlFor="songRequest">Luncheon Playlist Request</label>
                <input
                  id="songRequest"
                  type="text"
                  value={songRequest}
                  onChange={(e) => setSongRequest(e.target.value)}
                  placeholder="Artist & Song Title that gets you smiling"
                />
              </div>

              <p className="popia-note">
                Privacy notice: Any dietary or allergen information shared above is collected with your consent solely to share with our luncheon caterer and venue team, and will be deleted after the celebration.
              </p>

              <button className="btn-primary" type="submit" style={{ width: '100%' }}>
                Submit Luncheon RSVP
              </button>
            </form>
          ) : (
            <div className="rsvp-confirmation">
              <img src={`${BASE_PATH}/assets/hands-sunset.jpg`} alt="Thabo and Moipone's hands at sunset" />
              <div className="section-kicker">Response Recorded</div>
              <h3 className="section-title" style={{ fontSize: '2rem' }}>Thank You!</h3>
              <p className="section-lead" style={{ marginBottom: 22 }}>
                {attendingMembers.length > 0
                  ? `We can't wait to celebrate with ${attendingMembers.join(' & ')}! ${
                      songRequest ? `Your song request ("${songRequest}") has been noted for the luncheon playlist.` : ''
                    }`
                  : 'Thank you for letting us know—we will miss celebrating with you in person.'}
              </p>
              <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
                <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-primary">
                  Send Note on WhatsApp
                </a>
                <button type="button" className="btn-secondary" onClick={() => setSubmitted(false)}>
                  Update Response
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 8. Interactive NFC Seating Plan Demo */}
      <section className="nfc-section" id="seating">
        <div className="nfc-container">
          <div className="section-header">
            <div className="section-kicker">Day-Of Experience Preview</div>
            <h2 className="section-title">Tap-to-Find-Your-Seat (NFC Demo)</h2>
            <p className="section-lead">
              When guests tap the brass NFC medallion on the luncheon seating board, this lightweight map opens instantly—even on low venue Wi-Fi.
            </p>
          </div>

          <div className="nfc-grid">
            <div className="nfc-search-panel">
              <div className="nfc-badge-row">&#9673; NTAG213 Tap Ready &middot; QR Fallback Paired</div>
              <input
                type="search"
                className="nfc-input"
                value={seatQuery}
                onChange={(e) => handleSeatSearch(e.target.value)}
                placeholder="Type a guest name (e.g. Nomsa, Lerato, Kabelo)..."
                aria-label="Search guest name for seating plan"
              />

              <div className="sample-chips">
                {['Nomsa', 'Kabelo', 'Lerato', 'Tshilidzi', 'Bongani'].map((sample) => (
                  <button
                    key={sample}
                    type="button"
                    className="sample-chip"
                    onClick={() => handleSeatSearch(sample)}
                  >
                    {sample}
                  </button>
                ))}
              </div>

              <div className="seat-result">
                {selectedTable ? (
                  <>
                    <small>{matchedGuest ? `Seat Found for ${matchedGuest}` : 'Selected Table'}</small>
                    <h4>{selectedTable.name}</h4>
                    <p style={{ fontSize: '0.88rem', color: 'var(--color-ink-muted)' }}>
                      <strong>Tablemates:</strong> {selectedTable.guests.join(', ')}
                    </p>
                  </>
                ) : seatQuery.trim() ? (
                  <>
                    <small>No Match Yet</small>
                    <h4>Check Spelling</h4>
                    <p style={{ fontSize: '0.88rem', color: 'var(--color-ink-muted)' }}>
                      Try one of the sample guests above (Nomsa, Kabelo, Lerato, Tshilidzi, Bongani).
                    </p>
                  </>
                ) : (
                  <>
                    <small>Interactive Table Lookup</small>
                    <h4>Search or Tap a Table</h4>
                    <p style={{ fontSize: '0.9rem', color: 'var(--color-ink-muted)' }}>
                      Try tapping any sample guest chip above or clicking a woven table ring on the floor plan to preview the live highlight.
                    </p>
                  </>
                )}
              </div>
            </div>

            <div className="floorplan-card">
              <svg className="floorplan-svg" viewBox="0 0 520 340" role="img" aria-label="Interactive luncheon seating floor plan">
                <rect x="8" y="8" width="504" height="324" rx="14" fill="#FAF4EC" stroke="#C69C53" strokeWidth="1.5" strokeDasharray="4 4" />
                <rect x="160" y="24" width="200" height="40" rx="20" fill="#4A1827" stroke="#C69C53" strokeWidth="2" />
                <text x="260" y="49" textAnchor="middle" fill="#FAF4EC" fontFamily="Cormorant Garamond, serif" fontSize="16" fontWeight="600">
                  Thabo &amp; Moipone
                </text>

                {SEATING_TABLES.map((t) => {
                  const isHighlighted = selectedTable?.table === t.table;
                  return (
                    <g
                      key={t.table}
                      className={`table-node ${isHighlighted ? 'highlighted' : ''}`}
                      transform={`translate(${t.x}, ${t.y})`}
                      onClick={() => {
                        setSelectedTable(t);
                        setMatchedGuest(null);
                      }}
                    >
                      <circle className="table-ring" r="36" fill="#EFE3D4" stroke="#C69C53" strokeWidth="2.5" />
                      <circle r="30" fill="none" stroke="#1A1615" strokeWidth="1" strokeDasharray="3 3" />
                      <text className="table-num" y="-2" textAnchor="middle" fill="#A8263D" fontFamily="Cormorant Garamond, serif" fontSize="22" fontWeight="700">
                        {t.table}
                      </text>
                      <text y="14" textAnchor="middle" fill="#6B5853" fontSize="9" letterSpacing="1">
                        {t.shortLabel}
                      </text>
                    </g>
                  );
                })}

                <text x="260" y="316" textAnchor="middle" fill="#6B5853" fontSize="10" letterSpacing="2">
                  GARDEN TERRACE &middot; ENTRANCE
                </text>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Engagement Gallery */}
      <section className="content-section" id="gallery">
        <div className="section-header">
          <div className="section-kicker">Moments</div>
          <h2 className="section-title">The Engagement Chapter</h2>
        </div>
        <div className="gallery-grid">
          <img src={`${BASE_PATH}/assets/roses-color.jpg`} alt="Thabo and Moipone smiling surrounded by crimson roses" />
          <img src={`${BASE_PATH}/assets/bw-ring-shoulder.jpg`} alt="Black and white portrait showcasing the engagement ring" />
          <img src={`${BASE_PATH}/assets/hands-sunset.jpg`} alt="Hands intertwined with engagement ring at sunset" />
          <img src={`${BASE_PATH}/assets/bw-roses.jpg`} alt="Black and white candid moment laughing among roses" />
        </div>
      </section>

      <footer>
        <div className="footer-script">Thabo &amp; Moipone</div>
        <p>Engagement Luncheon &middot; Sunset Botanical Heritage (Next.js App Router)</p>
      </footer>

      <nav className="mobile-sticky" aria-label="Quick navigation">
        <a href="#details">Details</a>
        <a href="#seating">Find Seat</a>
        <a href="#rsvp" className="cta">RSVP</a>
      </nav>
    </main>
  );
}
