import { motion } from "framer-motion";
import {
  Calendar,
  Clock,
  ExternalLink,
  Heart,
  MapPin,
  Navigation,
  Sparkles,
} from "lucide-react";

const BASE = import.meta.env.BASE_URL;

const VENUE_ADDRESS = "742 Willow Lane, Austin, Texas 78701";
const VENUE_NAME = "Evergreen Pavilion";
const MAPS_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${VENUE_NAME}, ${VENUE_ADDRESS}`)}`;
const MAPS_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(`${VENUE_NAME}, ${VENUE_ADDRESS}`)}&output=embed`;
const CALENDAR_LINK = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=Aarav%20%26%20Kavya%20Wedding%20Ceremony&dates=20270214T160000/20270214T180000&location=${encodeURIComponent(`${VENUE_NAME}, ${VENUE_ADDRESS}`)}`;

const CALENDAR_WEEK = [
  { day: "Thu", date: 11 },
  { day: "Fri", date: 12 },
  { day: "Sat", date: 13 },
  { day: "Sun", date: 14, wedding: true },
  { day: "Mon", date: 15 },
  { day: "Tue", date: 16 },
  { day: "Wed", date: 17 },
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
              <span>Sunday</span>
            </div>
            <div className="wedding-date-feature__copy">
              <h3>14 Feb 2027</h3>
              <span>Two hearts, one beautiful beginning</span>
            </div>
          </motion.div>
          <motion.div className="wedding-calendar" {...reveal(0.16)}>
            <div className="wedding-calendar__heading">
              <span>February</span>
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
          <motion.div className="wedding-fact wedding-fact--time" {...reveal(0.22)}>
            <Clock size={21} strokeWidth={1.4} />
            <div>
              <p>Ceremony Time</p>
              <h3>4:00 PM – 6:00 PM</h3>
            </div>
          </motion.div>
          <motion.aside className="wedding-dress-code" {...reveal(0.26, 14)}>
            <span className="wedding-dress-code__icon" aria-hidden="true">
              <Sparkles />
            </span>
            <div className="wedding-dress-code__copy">
              <p>Dress Code</p>
              <strong>Come as you feel most comfortable</strong>
              <span>
                We will be dressed in festive garden attire. Please wear whatever
                makes you feel comfortable and ready to celebrate with us.
              </span>
              <div className="wedding-dress-code__signatures" aria-hidden="true">
                <i>Garden</i>
                <b>✦</b>
                <i>Festive</i>
                <b>✦</b>
                <i>Comfortable</i>
              </div>
            </div>
          </motion.aside>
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
