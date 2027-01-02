import React, { useState } from 'react';
import { Check, Feather, HeartHandshake, Loader2, Send } from 'lucide-react';
import { weddingData } from '../data/weddingData';
import { LotusDivider } from './Ornaments';
import { useInView } from '../hooks/useInView';

interface RsvpSubmission {
  fullName: string;
  contact: string;
  attending: 'accept' | 'decline';
  guests: string;
  ceremonies: string[];
  notes: string;
  submittedAt: string;
  sheetSynced: boolean;
}

const STORAGE_KEY = 'vruneel_wedding_rsvp_v1';

export const RsvpSection: React.FC = () => {
  const { ref: revealRef, inView } = useInView<HTMLDivElement>(0.12);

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
  const [isSubmitting, setIsSubmitting] = useState(false);

  const toggleCeremony = (label: string) => {
    setCeremonies((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setError('Please enter your name or family name.');
      return;
    }
    setError('');
    setIsSubmitting(true);

    const trimmedName = fullName.trim();
    const trimmedContact = contact.trim();
    const trimmedNotes = notes.trim();
    const selectedGuests = attending === 'accept' ? guests : '0 Guests';
    const selectedCeremonies = attending === 'accept' ? ceremonies : [];
    const responseLabel =
      attending === 'accept' ? 'Joyfully Accepts' : 'Regretfully Declines';

    let sheetSynced = false;
    let syncError = '';
    const webAppUrl = weddingData.rsvp.googleSheetWebAppUrl.trim();

    if (webAppUrl) {
      const payload = JSON.stringify({
        timestamp: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
        fullName: trimmedName,
        contact: trimmedContact || '-',
        attending: responseLabel,
        guests: selectedGuests,
        ceremonies: selectedCeremonies.length > 0 ? selectedCeremonies.join(', ') : '-',
        notes: trimmedNotes || '-',
      });

      try {
        // text/plain is a CORS-safelisted simple request (no OPTIONS preflight),
        // and Google Apps Script returns Access-Control-Allow-Origin: * on the 302 target
        // when deployed with "Who has access: Anyone".
        const res = await fetch(webAppUrl, {
          method: 'POST',
          redirect: 'follow',
          headers: {
            'Content-Type': 'text/plain;charset=utf-8',
          },
          body: payload,
        });

        if (res.ok) {
          const text = await res.text();
          try {
            const json = JSON.parse(text) as { status?: string; message?: string };
            if (json.status === 'ok') {
              sheetSynced = true;
            } else {
              syncError = json.message || 'Sheet script returned an error.';
            }
          } catch {
            // If Google returned an HTML sign-in page, deployment access is likely not set to "Anyone"
            syncError = 'Could not verify sheet save. Please check Apps Script access is set to Anyone.';
          }
        } else {
          syncError = `Sheet endpoint returned status ${res.status}.`;
        }
      } catch {
        // Fallback: retry with no-cors in case a strict mobile browser/proxy blocked reading the redirect response
        try {
          await fetch(webAppUrl, {
            method: 'POST',
            mode: 'no-cors',
            headers: {
              'Content-Type': 'text/plain;charset=utf-8',
            },
            body: payload,
          });
          sheetSynced = true;
        } catch {
          syncError = 'Network error while saving RSVP. Please try again.';
        }
      }
    }

    if (syncError) {
      setError(syncError);
      setIsSubmitting(false);
      return;
    }

    const submission: RsvpSubmission = {
      fullName: trimmedName,
      contact: trimmedContact,
      attending,
      guests: selectedGuests,
      ceremonies: selectedCeremonies,
      notes: trimmedNotes,
      submittedAt: new Date().toISOString(),
      sheetSynced,
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(submission));
    } catch {
      // Ignore storage restrictions
    }

    setIsSubmitting(false);
    setSavedRsvp(submission);
  };

  return (
    <section id="rsvp" className="rsvp-section">
      <div
        id="section-rsvp"
        ref={revealRef}
        className={`rsvp-dreamy-wrap reveal-fade-up ${inView ? 'in-view' : ''}`}
      >
        <div className="section-header rsvp-header">
          <div className="rsvp-botanical-crest" aria-hidden="true">
            <svg viewBox="0 0 120 48" fill="none" width="110" height="44">
              <path
                d="M12 30 Q34 12 46 28"
                stroke="#6c874c"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
              <path
                d="M108 30 Q86 12 74 28"
                stroke="#6c874c"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
              <rect
                x="40"
                y="12"
                width="40"
                height="26"
                rx="5"
                fill="#fffaf0"
                stroke="#c88930"
                strokeWidth="1.3"
              />
              <path d="M40 14 L60 27 L80 14" stroke="#c88930" strokeWidth="1.2" fill="none" />
              <circle cx="60" cy="24" r="4.5" fill="#e8587a" />
              <circle cx="24" cy="22" r="4" fill="#f3a8ba" />
              <circle cx="96" cy="22" r="4" fill="#f3a8ba" />
            </svg>
          </div>
          <span className="section-eyebrow rsvp-eyebrow">Kindly Respond</span>
          <h2 className="section-heading rsvp-title">R.S.V.P</h2>
          <LotusDivider variant="rose" />
          <p className="section-subtitle rsvp-deadline">
            Please confirm your presence by {weddingData.dates.rsvpDeadline}
          </p>
        </div>

        <div className="rsvp-dreamy-glass-card rsvp-card">
          <svg
            viewBox="0 0 72 72"
            fill="none"
            className="rsvp-floral-corner rsvp-floral-tl"
            aria-hidden="true"
          >
            <path d="M6 62 Q12 24 58 8" stroke="#78925a" strokeWidth="1.2" strokeOpacity="0.6" />
            <circle cx="20" cy="26" r="5" fill="#f2a7b8" fillOpacity="0.7" />
            <circle cx="34" cy="17" r="4" fill="#fffaf0" stroke="#dfb063" strokeWidth="0.9" />
          </svg>
          <svg
            viewBox="0 0 72 72"
            fill="none"
            className="rsvp-floral-corner rsvp-floral-br"
            aria-hidden="true"
          >
            <path d="M66 10 Q60 48 14 64" stroke="#78925a" strokeWidth="1.2" strokeOpacity="0.6" />
            <circle cx="52" cy="46" r="5" fill="#f2a7b8" fillOpacity="0.7" />
            <circle cx="38" cy="55" r="4" fill="#fffaf0" stroke="#dfb063" strokeWidth="0.9" />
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

              <div className="rsvp-confirm-actions">
                <button
                  type="button"
                  className="rsvp-edit-btn"
                  onClick={() => setSavedRsvp(null)}
                >
                  Update Response
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className="field-group form-group">
                <label htmlFor="rsvp-name" className="field-label dreamy-label form-label">
                  <Feather size={12} />
                  <span>Your Full Name *</span>
                </label>
                <input
                  id="rsvp-name"
                  type="text"
                  className="dreamy-input form-input"
                  placeholder="Enter your name or family name"
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (error) setError('');
                  }}
                  required
                  disabled={isSubmitting}
                />
              </div>

              {error && <p className="rsvp-error">{error}</p>}

              <div className="field-group form-group">
                <label htmlFor="rsvp-contact" className="field-label dreamy-label form-label">
                  <span>Phone or Email</span>
                </label>
                <input
                  id="rsvp-contact"
                  type="text"
                  className="dreamy-input form-input"
                  placeholder="+91 98XXX XXXXX or email@example.com"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  disabled={isSubmitting}
                />
              </div>

              <div className="field-group form-group">
                <span className="field-label dreamy-label form-label">
                  <HeartHandshake size={12} />
                  <span>Will You Join Us?</span>
                </span>
                <div className="chip-grid pill-group">
                  <button
                    type="button"
                    className={`dreamy-chip pill-option ${attending === 'accept' ? 'selected is-active' : ''}`}
                    onClick={() => setAttending('accept')}
                    disabled={isSubmitting}
                  >
                    Joyfully Accepts
                  </button>
                  <button
                    type="button"
                    className={`dreamy-chip pill-option ${attending === 'decline' ? 'selected is-active' : ''}`}
                    onClick={() => setAttending('decline')}
                    disabled={isSubmitting}
                  >
                    Regretfully Declines
                  </button>
                </div>
              </div>

              {attending === 'accept' && (
                <>
                  <div className="field-group form-group">
                    <label htmlFor="rsvp-guests" className="field-label dreamy-label form-label">
                      <span>Number of Guests</span>
                    </label>
                    <select
                      id="rsvp-guests"
                      className="dreamy-input form-select"
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      disabled={isSubmitting}
                    >
                      <option value="1 Guest">1 Guest</option>
                      <option value="2 Guests">2 Guests</option>
                      <option value="3 Guests">3 Guests</option>
                      <option value="4 Guests">4 Guests</option>
                      <option value="5 Guests">5 Guests</option>
                      <option value="6+ Guests">6+ Guests</option>
                    </select>
                  </div>

                  <div className="field-group form-group">
                    <span className="field-label dreamy-label form-label">
                      <span>Ceremonies Attending</span>
                    </span>
                    <div className="chip-grid pill-group">
                      {weddingData.events.map((event) => {
                        const active = ceremonies.includes(event.label);
                        return (
                          <button
                            key={event.id}
                            type="button"
                            className={`dreamy-chip pill-option ${active ? 'selected is-active' : ''}`}
                            onClick={() => toggleCeremony(event.label)}
                            disabled={isSubmitting}
                          >
                            {event.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </>
              )}

              <div className="field-group form-group">
                <label htmlFor="rsvp-notes" className="field-label dreamy-label form-label">
                  <span>Dietary Preferences or Arrival Note</span>
                </label>
                <textarea
                  id="rsvp-notes"
                  rows={2}
                  className="dreamy-input form-textarea"
                  placeholder="Dietary preferences, arrival details, or special note..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  disabled={isSubmitting}
                />
              </div>

              <button
                type="submit"
                className="dreamy-submit-btn rsvp-submit-btn"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={15} strokeWidth={2.2} className="spin-icon" />
                    <span>Saving RSVP...</span>
                  </>
                ) : (
                  <>
                    <Send size={15} strokeWidth={2} />
                    <span>Confirm Attendance</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
