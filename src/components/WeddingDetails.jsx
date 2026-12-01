import { motion } from "framer-motion";
import {
  Calendar,
  Clock,
  ExternalLink,
  Heart,
  MapPin,
  Navigation,
} from "lucide-react";

const BASE = import.meta.env.BASE_URL;

const VENUE_ADDRESS = "Salem main road, Kallakurichi";
const VENUE_NAME = "VAS a/c Mahal";
const MAPS_LINK = "https://maps.app.goo.gl/3mZWeAv1eULJXhHPA";
// Official Google Maps embed for VAS Thirumana Mahal
const MAPS_EMBED =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3906.5414728637215!2d78.95844129999999!3d11.726853799999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bab66f1410b4e17%3A0x734e76cb0976f108!2sVAS%20Thirumana%20Mahal!5e0!3m2!1sen!2sin!4v1796138671177!5m2!1sen!2sin";
const CALENDAR_LINK = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=Vignesh%20%26%20Jananipriya%20Wedding&dates=20261213T180000/20261214T073000&location=${encodeURIComponent(`${VENUE_NAME}, ${VENUE_ADDRESS}`)}`;

const CALENDAR_WEEK = [
  { day: "Thu", date: 10 },
  { day: "Fri", date: 11 },
  { day: "Sat", date: 12 },
  { day: "Sun", date: 13, wedding: true },
  { day: "Mon", date: 14, wedding: true },
  { day: "Tue", date: 15 },
  { day: "Wed", date: 16 },
];

const PROGRAMS = [
  { date: "13 Dec · Sunday", name: "Reception", time: "From 6:00 PM onwards" },
  { date: "14 Dec · Monday", name: "Muhurtham", time: "6:00 AM – 7:30 AM" },
];

const reveal = (delay = 0, offset = 24) => ({
  initial: { opacity: 0, y: offset, scale: 0.988 },
  whileInView: { opacity: 1, y: 0, scale: 1 },
  viewport: { once: true, amount: 0.16 },
  transition: { duration: 1.15, delay, ease: [0.16, 1, 0.3, 1] },
});

const Botanical = () => (
  <svg className="details-botanical" viewBox="0 0 90 30" aria-hidden="true">
    <path d="M45 24C41 19 41 13 45 7C49 13 49 19 45 24Z" />
    <path d="M42 19C35 21 30 18 29 13C35 12 40 15 42 19Z" />
    <path d="M48 19C55 21 60 18 61 13C55 12 50 15 48 19Z" />
    <path d="M29 17C22 21 15 19 11 15C17 13 22 14 27 16" />
    <path d="M61 17C68 21 75 19 79 15C73 13 68 14 63 16" />
  </svg>
);

const WeddingDetails = () => (
  <section className="wedding-details" id="venue">
    <div className="wedding-details__card">
      <picture className="wedding-details__picture" aria-hidden="true">
        <source
          media="(min-width: 900px)"
          srcSet={`${BASE}assets/optimized/backgrounds/family-desktop.webp`}
        />
        <img
          className="wedding-details__photo"
          src={`${BASE}assets/optimized/backgrounds/family-mobile.webp`}
          alt=""
        />
      </picture>
      <div className="wedding-details__wash" />
      <div className="wedding-details__content">
        <motion.header className="wedding-details__header" {...reveal(0.04)}>
          <p>Save the date</p>
          <h2>Wedding Details</h2>
          <Botanical />
        </motion.header>
        <div className="wedding-details__left">
          <motion.div className="wedding-date-feature" {...reveal(0.08)}>
            <div className="wedding-date-feature__day">
              <span>Monday</span>
            </div>
            <div className="wedding-date-feature__copy">
              <h3>14 Dec 2026</h3>
              <span>Two hearts, one beautiful beginning</span>
            </div>
          </motion.div>
          <motion.div className="wedding-calendar" {...reveal(0.16)}>
            <div className="wedding-calendar__heading">
              <span>December</span>
            </div>
            <div className="wedding-calendar__weekdays">
              {CALENDAR_WEEK.map(({ day }) => (
                <span key={day}>{day}</span>
              ))}
            </div>
            <div className="wedding-calendar__days">
              {CALENDAR_WEEK.map(({ date, wedding }) => (
                <div key={date}>
                  <span className={wedding ? "is-wedding-day" : ""}>
                    {wedding && <Heart aria-hidden="true" />}
                    <i>{date}</i>
                  </span>
                </div>
              ))}
            </div>
            <div className="wedding-calendar__events">
              {PROGRAMS.map(({ date, name, time }) => (
                <div key={name}>
                  <Heart aria-hidden="true" />
                  <span>{date}</span>
                  <strong>{name}</strong>
                  <em>{time}</em>
                </div>
              ))}
            </div>
            <a
              className="wedding-calendar__action"
              href={CALENDAR_LINK}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Calendar size={14} />
              Add to calendar
            </a>
          </motion.div>
          {PROGRAMS.map(({ date, name, time }, index) => (
            <motion.div
              key={name}
              className="wedding-fact wedding-fact--time"
              {...reveal(0.22 + index * 0.04)}
            >
              <Clock size={21} strokeWidth={1.4} />
              <div>
                <p>
                  {name} · {date}
                </p>
                <h3>{time}</h3>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="wedding-details__right">
          <motion.div className="wedding-facts" {...reveal(0.24)}>
            <div className="wedding-fact">
              <MapPin size={21} strokeWidth={1.4} />
              <div>
                <p>Wedding Venue</p>
                <h3>{VENUE_NAME}</h3>
                <span>{VENUE_ADDRESS}</span>
              </div>
            </div>
          </motion.div>
          <motion.a
            className="wedding-directions"
            href={MAPS_LINK}
            target="_blank"
            rel="noopener noreferrer"
            {...reveal(0.3, 14)}
          >
            <Navigation size={16} />
            Get directions
            <ExternalLink size={13} />
          </motion.a>
          <motion.div className="wedding-map" {...reveal(0.34)}>
            <div className="wedding-map__heading">
              <div>
                <MapPin size={16} />
                <span>{VENUE_NAME}</span>
              </div>
              <a href={MAPS_LINK} target="_blank" rel="noopener noreferrer">
                Open in Maps <ExternalLink size={12} />
              </a>
            </div>
            <div className="wedding-map__frame">
              <iframe
                title="Wedding venue location"
                src={MAPS_EMBED}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  </section>
);

export default WeddingDetails;
