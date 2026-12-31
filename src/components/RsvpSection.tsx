import React, { useState } from 'react';
import { Check, Feather, Heart, Send } from 'lucide-react';
import { weddingData } from '../data/weddingData';
import { LotusDivider } from './Ornaments';

interface RsvpSubmission {
  fullName: string;
  contact: string;
  attending: 'accept' | 'decline';
  guests: string;
  ceremonies: string[];
  notes: string;
  submittedAt: string;
}

const STORAGE_KEY = 'vruneel_wedding_rsvp_v1';

export const RsvpSection: React.FC = () => {
  const [savedRsvp, setSavedRsvp] = useState<RsvpSubmission | null>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as RsvpSubmission) : null;
    } catch {
      return null;
    }
  });

  const [fullName, setFullName] = useState(savedRsvp?.fullName ?? '');
  const [contact, setContact] = useState(savedRsvp?.contact ?? '');
  const [attending, setAttending] = useState<'accept' | 'decline'>(
    savedRsvp?.attending ?? 'accept'
  );
  const [guests, setGuests] = useState(savedRsvp?.guests ?? '2 Guests');
  const [ceremonies, setCeremonies] = useState<string[]>(
    savedRsvp?.ceremonies ?? weddingData.events.map((e) => e.label)
  );
  const [notes, setNotes] = useState(savedRsvp?.notes ?? '');
  const [error, setError] = useState('');

  const toggleCeremony = (label: string) => {
    setCeremonies((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setError('Please enter your name or family name.');
      return;
    }
    setError('');

    const submission: RsvpSubmission = {
      fullName: fullName.trim(),
      contact: contact.trim(),
      attending,
      guests: attending === 'accept' ? guests : '0 Guests',
      ceremonies: attending === 'accept' ? ceremonies : [],
      notes: notes.trim(),
      submittedAt: new Date().toISOString(),
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(submission));
    } catch {
      // Ignore storage restrictions
    }
    setSavedRsvp(submission);
  };

  return (
    <section id="rsvp" className="rsvp-section">
      <div className="rsvp-header">
        <p className="eyebrow-rose">RSVP</p>
        <h2 className="rsvp-title">Kindly Respond</h2>
        <LotusDivider variant="rose" />
        <p className="rsvp-deadline">
          Please confirm your presence by {weddingData.dates.rsvpDeadline}
        </p>
      </div>

      <div className="rsvp-card">
        {/* Delicate floral top-left accent matching screenshot */}
        <svg
          className="rsvp-corner-flourish"
          viewBox="0 0 80 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M10 68 C16 40, 34 22, 68 12"
            stroke="#8ea87f"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <circle cx="24" cy="40" r="4.5" fill="#efa2b7" />
          <circle cx="24" cy="40" r="1.8" fill="#fff5cc" />
          <circle cx="42" cy="24" r="4" fill="#eec46e" />
          <circle cx="42" cy="24" r="1.5" fill="#ffffff" />
        </svg>

        {savedRsvp ? (
          <div className="rsvp-confirmation">
            <div className="rsvp-confirm-icon">
              <Check size={26} strokeWidth={2.4} />
            </div>
            <h3 className="rsvp-confirm-title">
              {savedRsvp.attending === 'accept'
                ? 'Thank You, See You Soon!'
                : 'Thank You for Letting Us Know'}
            </h3>
            <p className="rsvp-confirm-text">
              {savedRsvp.attending === 'accept'
                ? `We are overjoyed to celebrate with you, ${savedRsvp.fullName}! Your RSVP for ${weddingData.bride.firstName} & ${weddingData.groom.firstName}'s wedding has been recorded.`
                : `We will miss your presence, ${savedRsvp.fullName}, and cherish your warm blessings for ${weddingData.bride.firstName} & ${weddingData.groom.firstName}.`}
            </p>

            <div className="rsvp-summary-box">
              <div>
                <strong>Guest:</strong> {savedRsvp.fullName}
              </div>
              <div>
                <strong>Response:</strong>{' '}
                {savedRsvp.attending === 'accept' ? 'Joyfully Accepts' : 'Regretfully Declines'}
              </div>
              {savedRsvp.attending === 'accept' && (
                <>
                  <div>
                    <strong>Party Size:</strong> {savedRsvp.guests}
                  </div>
                  {savedRsvp.ceremonies.length > 0 && (
                    <div>
                      <strong>Ceremonies:</strong> {savedRsvp.ceremonies.join(', ')}
                    </div>
                  )}
                </>
              )}
              {savedRsvp.notes && (
                <div>
                  <strong>Note:</strong> {savedRsvp.notes}
                </div>
              )}
            </div>

            <button
              type="button"
              className="rsvp-edit-btn"
              onClick={() => setSavedRsvp(null)}
            >
              Update Response
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="rsvp-name" className="form-label">
                <Feather size={12} />
                <span>YOUR FULL NAME *</span>
              </label>
              <input
                id="rsvp-name"
                type="text"
                className="form-input"
                placeholder="Enter your name or family name"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  if (error) setError('');
                }}
                required
              />
            </div>

            {error && <p className="rsvp-error">{error}</p>}

            <div className="form-group">
              <label htmlFor="rsvp-contact" className="form-label">
                <span>PHONE OR EMAIL</span>
              </label>
              <input
                id="rsvp-contact"
                type="text"
                className="form-input"
                placeholder="+91 98XXX XXXXX or email@example.com"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
              />
            </div>

            <div className="form-group">
              <span className="form-label">
                <Heart size={12} />
                <span>WILL YOU JOIN US?</span>
              </span>
              <div className="pill-group">
                <button
                  type="button"
                  className={`pill-option ${attending === 'accept' ? 'is-active' : ''}`}
                  onClick={() => setAttending('accept')}
                >
                  Joyfully Accepts
                </button>
                <button
                  type="button"
                  className={`pill-option ${attending === 'decline' ? 'is-active' : ''}`}
                  onClick={() => setAttending('decline')}
                >
                  Regretfully Declines
                </button>
              </div>
            </div>

            {attending === 'accept' && (
              <>
                <div className="form-group">
                  <label htmlFor="rsvp-guests" className="form-label">
                    <span>NUMBER OF GUESTS</span>
                  </label>
                  <select
                    id="rsvp-guests"
                    className="form-select"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                  >
                    <option value="1 Guest">1 Guest</option>
                    <option value="2 Guests">2 Guests</option>
                    <option value="3 Guests">3 Guests</option>
                    <option value="4 Guests">4 Guests</option>
                    <option value="5+ Guests">5+ Guests</option>
                  </select>
                </div>

                <div className="form-group">
                  <span className="form-label">
                    <span>CEREMONIES ATTENDING</span>
                  </span>
                  <div className="pill-group">
                    {weddingData.events.map((event) => {
                      const active = ceremonies.includes(event.label);
                      return (
                        <button
                          key={event.id}
                          type="button"
                          className={`pill-option ${active ? 'is-active' : ''}`}
                          onClick={() => toggleCeremony(event.label)}
                        >
                          {event.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            )}

            <div className="form-group">
              <label htmlFor="rsvp-notes" className="form-label">
                <span>DIETARY PREFERENCES OR ARRIVAL NOTE</span>
              </label>
              <textarea
                id="rsvp-notes"
                className="form-textarea"
                placeholder="Dietary preferences, arrival details, or special note..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            <button type="submit" className="rsvp-submit-btn">
              <Send size={15} strokeWidth={2} />
              <span>CONFIRM ATTENDANCE</span>
            </button>
          </form>
        )}
      </div>
    </section>
  );
};
