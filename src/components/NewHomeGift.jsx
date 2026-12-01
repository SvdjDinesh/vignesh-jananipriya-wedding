import { useState } from "react";

const GIFT_EMAIL = "aarav.kavya@example.com";

const NewHomeGift = () => {
  const [copied, setCopied] = useState(false);

  return (
    <section className="new-home-gift" id="new-home">
      <div className="new-home-gift__card">
        <span className="new-home-gift__icon" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <path d="m3 11 9-7 9 7" />
            <path d="M5.5 10v10h13V10" />
            <path d="M9.5 20v-6h5v6" />
          </svg>
        </span>
        <p className="new-home-gift__eyebrow">With gratitude</p>
        <h2>For Our New Home</h2>
        <p className="new-home-gift__message">
          New home, new adventures! If you'd like to spoil us a little, Visa or
          Amazon gift cards are our favourite way to help us decorate.
        </p>
        <span className="new-home-gift__divider" aria-hidden="true" />
        <div className="new-home-gift__email-panel">
          <a href={`mailto:${GIFT_EMAIL}`} className="new-home-gift__email">
            {GIFT_EMAIL}
          </a>
          <button
            type="button"
            onClick={async () => {
              await navigator.clipboard.writeText(GIFT_EMAIL);
              setCopied(true);
              window.setTimeout(() => setCopied(false), 1800);
            }}
            aria-label="Copy gift-card email address"
          >
            {copied ? (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m5 12 4 4L19 6" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="8" y="8" width="11" height="11" rx="2" />
                <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
              </svg>
            )}
            <span>{copied ? "Copied" : "Copy"}</span>
          </button>
        </div>
        <small className="new-home-gift__note">
          Visa &amp; Amazon gift cards welcome · your presence is always enough
        </small>
        <p className="new-home-gift__signoff">With gratitude, always.</p>
      </div>
    </section>
  );
};

export default NewHomeGift;
