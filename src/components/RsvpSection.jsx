import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CircleCheck, Heart, Send, Sparkles, User } from "lucide-react";

const MEAL_OPTIONS = [
  {
    value: "breakfast",
    title: "Breakfast only",
    time: "2:00 – 3:30 PM",
    description: "Join us for a relaxed afternoon welcome",
    icon: Sparkles,
  },
  {
    value: "lunch",
    title: "Lunch only",
    time: "6:30 – 9:00 PM",
    description: "Celebrate with us over dinner",
    icon: Heart,
  },
  {
    value: "both",
    title: "Breakfast & Lunch",
    time: "Stay for both",
    description: "Share the entire celebration with us",
    icon: Sparkles,
  },
];

const GuestCounter = ({ label, detail, value, icon: Icon, onChange, minimum = 0 }) => (
  <div className="rsvp-counter">
    <div className="rsvp-counter__label">
      <span>
        <Icon />
      </span>
      <div>
        <strong>{label}</strong>
        <small>{detail}</small>
      </div>
    </div>
    <div className="rsvp-counter__controls" aria-label={`${label} count`}>
      <button
        type="button"
        onClick={() => onChange(Math.max(minimum, value - 1))}
        disabled={value <= minimum}
      >
        −
      </button>
      <output aria-live="polite">{value}</output>
      <button
        type="button"
        onClick={() => onChange(Math.min(20, value + 1))}
        disabled={value >= 20}
      >
        +
      </button>
    </div>
  </div>
);

const RsvpSection = () => {
  const [name, setName] = useState("");
  const [adults, setAdults] = useState(1);
  const [kids, setKids] = useState(0);
  const [mealAttendance, setMealAttendance] = useState("both");
  const [status, setStatus] = useState("idle");

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!name.trim() || adults + kids < 1 || status === "saving") return;
    setStatus("saving");
    setName("");
    setAdults(1);
    setKids(0);
    setMealAttendance("both");
    setStatus("success");
    try {
      const { default: confetti } = await import("canvas-confetti");
      confetti({
        particleCount: 75,
        spread: 70,
        origin: { y: 0.65 },
        colors: ["#8B6508", "#C9A46A", "#F4E4C6"],
      });
    } catch {
      // confetti is decorative only
    }
    window.setTimeout(() => setStatus("idle"), 5000);
  };

  return (
    <section className="wishes-section rsvp-section" id="rsvp">
      <header className="rsvp-section__header">
        <p>With love, we invite you</p>
        <h2>
          Grace Us With
          <br />
          Your Presence
        </h2>
        <svg viewBox="0 0 90 30" aria-hidden="true">
          <path d="M45 24C41 19 41 13 45 7C49 13 49 19 45 24Z" />
          <path d="M42 19C35 21 30 18 29 13C35 12 40 15 42 19Z" />
          <path d="M48 19C55 21 60 18 61 13C55 12 50 15 48 19Z" />
          <path d="M29 17C22 21 15 19 11 15C17 13 22 14 27 16" />
          <path d="M61 17C68 21 75 19 79 15C73 13 68 14 63 16" />
        </svg>
        <span>Your presence and blessings will make our celebration complete</span>
      </header>
      <form className="rsvp-card" onSubmit={handleSubmit}>
        <span className="rsvp-card__corner rsvp-card__corner--top" aria-hidden="true" />
        <span className="rsvp-card__corner rsvp-card__corner--bottom" aria-hidden="true" />
        <div className="rsvp-card__seal">
          <span>A</span>
          <i>&amp;</i>
          <span>K</span>
        </div>
        <div className="rsvp-card__topline">
          <span />
          <i>Kindly respond</i>
          <span />
        </div>
        <div className="rsvp-card__welcome">
          <strong>Will you celebrate with us?</strong>
          <p>Kindly share your details below so we may welcome you with joy.</p>
        </div>
        <label className="rsvp-field">
          <span>
            <b>01</b> Your name
          </span>
          <div className="rsvp-input">
            <User />
            <input
              type="text"
              required
              maxLength={120}
              autoComplete="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Whom shall we welcome?"
            />
          </div>
        </label>
        <div className="rsvp-guests">
          <p>
            <b>02</b> Your family or party
          </p>
          <div className="rsvp-guests__grid">
            <GuestCounter
              label="Adults"
              detail="Age 13+"
              value={adults}
              icon={User}
              onChange={setAdults}
            />
            <GuestCounter
              label="Kids"
              detail="Age 12 & under"
              value={kids}
              icon={Heart}
              onChange={setKids}
            />
          </div>
        </div>
        <fieldset className="rsvp-meal">
          <legend>
            <b>03</b> When may we have your company?
          </legend>
          <div>
            {MEAL_OPTIONS.map(({ value, title, time, description, icon: Icon }) => (
              <label key={value} className={mealAttendance === value ? "is-selected" : ""}>
                <input
                  type="radio"
                  name="mealAttendance"
                  value={value}
                  checked={mealAttendance === value}
                  onChange={() => setMealAttendance(value)}
                />
                <span className="rsvp-meal__icon">
                  <Icon />
                </span>
                <span className="rsvp-meal__copy">
                  <strong>{title}</strong>
                  <small>{time}</small>
                  <em>{description}</em>
                </span>
                <span className="rsvp-meal__check" aria-hidden="true" />
              </label>
            ))}
          </div>
        </fieldset>
        <p className="rsvp-note">
          One loving response for your family or party is all we need.
        </p>
        <button type="submit" disabled={status === "saving"}>
          {status === "saving" ? <Sparkles className="is-spinning" /> : <Send />}
          {status === "saving" ? "Sending your response" : "Confirm your presence"}
        </button>
        <AnimatePresence mode="wait">
          {status === "success" && (
            <motion.div
              className="rsvp-success"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <CircleCheck />
              With grateful hearts, we look forward to celebrating with you.
            </motion.div>
          )}
        </AnimatePresence>
      </form>
    </section>
  );
};

export default RsvpSection;
