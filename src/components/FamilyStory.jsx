import { motion } from "framer-motion";

const BASE = import.meta.env.BASE_URL;

const reveal = (delay, offset = 20) => ({
  initial: { opacity: 0, y: offset, scale: 0.988 },
  whileInView: { opacity: 1, y: 0, scale: 1 },
  viewport: { once: true, amount: 0.18 },
  transition: { duration: 1.15, delay, ease: [0.16, 1, 0.3, 1] },
});

const Botanical = ({ large = false }) => (
  <svg
    className={`family-story__botanical ${large ? "family-story__botanical--large" : ""}`}
    viewBox="0 0 90 30"
    aria-hidden="true"
  >
    <path d="M45 24C41 19 41 13 45 7C49 13 49 19 45 24Z" />
    <path d="M42 19C35 21 30 18 29 13C35 12 40 15 42 19Z" />
    <path d="M48 19C55 21 60 18 61 13C55 12 50 15 48 19Z" />
    <path d="M29 17C22 21 15 19 11 15C17 13 22 14 27 16" />
    <path d="M61 17C68 21 75 19 79 15C73 13 68 14 63 16" />
  </svg>
);

const Profile = ({ role, name, parents, relation, place }) => (
  <motion.div className="family-story__profile" {...reveal(0.2)}>
    <p className="family-story__role">{role}</p>
    <h3 className="family-story__name">
      <span className="family-name__initial">{name.charAt(0)}</span>
      {name.slice(1)}
    </h3>
    <div className="family-story__family">
      <Botanical />
      <p className="family-story__relation">{relation}</p>
      <p className="family-story__parents">
        {parents[0]}
        <span>&amp;</span>
        {parents[1]}
      </p>
      <p className="family-story__place">{place}</p>
    </div>
  </motion.div>
);

const FamilyStory = () => (
  <section className="family-story" id="parents">
    <picture className="family-story__picture" aria-hidden="true">
      <source
        media="(min-width: 900px)"
        srcSet={`${BASE}assets/optimized/backgrounds/family-desktop.webp`}
      />
      <motion.img
        src={`${BASE}assets/optimized/backgrounds/family-mobile.webp`}
        alt=""
        className="family-story__photo"
        loading="lazy"
        initial={{ opacity: 0.35, scale: 1.055 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
      />
    </picture>
    <div className="family-story__veil" />
    <div className="family-story__content">
      <motion.header className="family-story__header" {...reveal(0.04, 14)}>
        <p className="family-story__eyebrow">With the blessings of</p>
        <h2>Our Families</h2>
        <div className="family-story__header-mark">
          <Botanical large />
        </div>
        <p className="family-story__intro">
          With joyful hearts, we invite you to celebrate
          <br />
          our wedding
        </p>
      </motion.header>
      <div className="family-story__profiles">
        <Profile
          role="The Groom"
          name="Vignesh"
          relation="Beloved son of"
          parents={["Sakkaravarthi", "Sangeetha"]}
          place="Thiyagadurgam, Kallakurichi"
        />
        <motion.div className="family-story__and" aria-hidden="true" {...reveal(0.28, 8)}>
          <span />
          <b>And</b>
          <span />
        </motion.div>
        <Profile
          role="The Bride"
          name="Jananipriya"
          relation="Beloved daughter of"
          parents={["Ramesh", "Kavitha"]}
          place="Attur, Salem"
        />
      </div>
      <motion.div className="family-story__closing" {...reveal(0.36, 8)}>
        <Botanical large />
      </motion.div>
    </div>
  </section>
);

export default FamilyStory;
