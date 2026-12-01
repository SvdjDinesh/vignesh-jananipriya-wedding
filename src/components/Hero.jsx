import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const BASE = import.meta.env.BASE_URL;

const WEDDING_TIMESTAMP = new Date("2026-12-14T00:30:00Z").getTime(); // 14 Dec 2026, 6:00 AM IST

const getTimeLeft = () => {
  const diff = WEDDING_TIMESTAMP - Date.now();
  if (diff <= 0) return null;
  return {
    days: Math.floor(diff / 864e5),
    hours: Math.floor((diff / 36e5) % 24),
    minutes: Math.floor((diff / 6e4) % 60),
    seconds: Math.floor((diff / 1e3) % 60),
  };
};

const reveal = (delay, isVisible, offset = 14) => ({
  initial: { opacity: 0, y: offset },
  animate: isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: offset },
  transition: {
    duration: 0.75,
    delay: Math.max(0, delay - 0.2),
    ease: [0.22, 1, 0.36, 1],
  },
});

const FALLING_LEAVES = [
  ["7%", "0s", "11s", "36px", "0.72"],
  ["16%", "-5s", "14s", "-28px", "0.5"],
  ["27%", "-9s", "12s", "44px", "0.62"],
  ["39%", "-2s", "15s", "-38px", "0.46"],
  ["51%", "-7s", "13s", "32px", "0.66"],
  ["63%", "-11s", "16s", "-42px", "0.52"],
  ["74%", "-4s", "12s", "38px", "0.7"],
  ["86%", "-8s", "15s", "-30px", "0.48"],
  ["94%", "-1s", "13s", "24px", "0.6"],
];

const Hero = ({ isVisible = true }) => {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft);

  useEffect(() => {
    const interval = window.setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => window.clearInterval(interval);
  }, []);

  const countdownItems = timeLeft
    ? [
        ["Days", timeLeft.days],
        ["Hours", timeLeft.hours],
        ["Mins", timeLeft.minutes],
        ["Secs", timeLeft.seconds],
      ]
    : null;

  return (
    <section
      className="invitation-hero"
      aria-label="Wedding invitation for Vignesh and Jananipriya"
    >
      <picture>
        <source
          media="(min-width: 900px)"
          srcSet={`${BASE}assets/optimized/backgrounds/hero-desktop.webp`}
        />
        <img
          src={`${BASE}assets/optimized/backgrounds/hero-mobile.webp`}
          alt=""
          aria-hidden="true"
          className="invitation-hero__photo"
          fetchPriority="high"
          loading="eager"
          decoding="sync"
        />
      </picture>
      <div
        className={`hero-falling-leaves ${isVisible ? "is-active" : ""}`}
        aria-hidden="true"
      >
        {FALLING_LEAVES.map(([left, delay, duration, drift, scale], index) => (
          <i
            key={index}
            style={{
              "--leaf-left": left,
              "--leaf-delay": delay,
              "--leaf-duration": duration,
              "--leaf-drift": drift,
              "--leaf-scale": scale,
            }}
          >
            <svg viewBox="0 0 30 22">
              <path
                className="hero-leaf__body"
                d="M3 18C6 7 14 2 26 3C24 12 17 19 6 19C5 19 4 19 3 18Z"
              />
              <path
                className="hero-leaf__vein"
                d="M3 19C9 14 15 10 24 5M10 14L9 9M15 11L15 6M11 14L17 16M16 10L21 12"
              />
            </svg>
          </i>
        ))}
      </div>
      <div className="invitation-hero__frame" aria-hidden="true">
        <i className="corner corner--tl" />
        <i className="corner corner--tr" />
        <i className="corner corner--bl" />
        <i className="corner corner--br" />
      </div>
      <header className="invitation-hero__heading">
        <motion.img
          src={`${BASE}assets/optimized/intro/logo.webp`}
          alt="Vignesh and Jananipriya monogram"
          className="invitation-hero__monogram"
          loading="eager"
          {...reveal(0.2, isVisible, -8)}
        />
        <motion.p className="invitation-hero__quote" {...reveal(0.38, isVisible)}>
          “Three sacred knots, one for love,
          <br />
          one for trust, and one for a lifetime
          <br />
          of togetherness.”
        </motion.p>
        <motion.h1
          className="invitation-hero__name invitation-hero__groom"
          {...reveal(0.56, isVisible)}
        >
          <span className="hero-name__initial">Vignesh</span>
        </motion.h1>
        <motion.div
          className="invitation-hero__ampersand"
          initial={{ opacity: 0, scale: 0.86 }}
          animate={isVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.86 }}
          transition={{ duration: 0.72, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
        >
          Weds
        </motion.div>
        <motion.h2
          className="invitation-hero__name invitation-hero__bride"
          {...reveal(0.86, isVisible)}
        >
          <span className="hero-name__initial">Jananipriya</span>
        </motion.h2>
        {countdownItems && (
          <motion.div
            className="hero-countdown"
            aria-label="Time remaining until the wedding day"
            {...reveal(1.02, isVisible, 10)}
          >
            {countdownItems.map(([label, value]) => (
              <div key={label} className="hero-countdown__item">
                <strong>{String(value).padStart(2, "0")}</strong>
                <span>{label}</span>
              </div>
            ))}
          </motion.div>
        )}
      </header>
      {countdownItems && (
        <div
          className="hero-countdown hero-countdown--desktop"
          aria-label="Time remaining until the wedding day"
        >
          {countdownItems.map(([label, value]) => (
            <div key={label} className="hero-countdown__item">
              <strong>{String(value).padStart(2, "0")}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default Hero;
