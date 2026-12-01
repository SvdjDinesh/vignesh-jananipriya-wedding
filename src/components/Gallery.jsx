import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Heart, X } from "lucide-react";

const BASE = import.meta.env.BASE_URL;

const PHOTOS = [
  { id: 1, src: `${BASE}genji_fort.jpeg`, title: "Forever" },
  { id: 2, src: `${BASE}forest.jpeg`, title: "Love" },
  { id: 3, src: `${BASE}pondy.jpeg`, title: "Happiness" },
  { id: 4, src: `${BASE}beach.jpeg`, title: "Together" },
  { id: 5, src: `${BASE}sun.jpeg`, title: "Joy" },
  { id: 6, src: `${BASE}teashop.jpeg`, title: "Forever" },
  { id: 7, src: `${BASE}flower.jpeg`, title: "Love" },
  { id: 8, src: `${BASE}golden.jpeg`, title: "Happiness" },
  { id: 9, src: `${BASE}nature.jpeg`, title: "Together" },
  { id: 10, src: `${BASE}purple.jpeg`, title: "Joy" },
];

const TOTAL = PHOTOS.length;

const Gallery = () => {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [[activeIndex, direction], setActive] = useState([0, 0]);

  const openLightbox = (index) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);
  const lightboxPrev = () =>
    lightboxIndex !== null && setLightboxIndex((lightboxIndex - 1 + TOTAL) % TOTAL);
  const lightboxNext = () =>
    lightboxIndex !== null && setLightboxIndex((lightboxIndex + 1) % TOTAL);

  const paginate = (dir) => {
    setActive(([index]) => [(index + dir + TOTAL) % TOTAL, dir]);
  };

  const selectThumb = (index) => {
    if (index === activeIndex) {
      openLightbox(index);
      return;
    }
    setActive([index, index > activeIndex ? 1 : -1]);
  };

  return (
    <section className="story-gallery" id="gallery">
      <motion.header
        className="story-gallery__header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
      >
        <p>Moments we treasure</p>
        <h2>Our Story</h2>
        <span>A collection of moments from our journey to forever.</span>
      </motion.header>
      <motion.div
        className="story-gallery__carousel"
        initial={{ opacity: 0, y: 26, scale: 0.988 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 1.2, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="story-album">
          <span className="story-album__folio">Vignesh &amp; Jananipriya · 2026</span>
          <div className="story-album__stage">
            <AnimatePresence initial={false} custom={direction} mode="popLayout">
              <motion.button
                key={PHOTOS[activeIndex].id}
                custom={direction}
                variants={{
                  enter: (dir) => ({
                    x: dir >= 0 ? "55%" : "-55%",
                    opacity: 0,
                    scale: 0.985,
                  }),
                  center: { x: 0, opacity: 1, scale: 1 },
                  exit: (dir) => ({
                    x: dir >= 0 ? "-55%" : "55%",
                    opacity: 0,
                    scale: 0.985,
                  }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 230, damping: 28 },
                  opacity: { duration: 0.24 },
                }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.75}
                onDragEnd={(event, info) => {
                  if (info.offset.x < -45 || info.velocity.x < -450) paginate(1);
                  if (info.offset.x > 45 || info.velocity.x > 450) paginate(-1);
                }}
                onClick={() => openLightbox(activeIndex)}
                className="story-album__photo"
                aria-label={`Open ${PHOTOS[activeIndex].title} photograph`}
              >
                <img
                  src={PHOTOS[activeIndex].src}
                  alt={PHOTOS[activeIndex].title}
                  draggable={false}
                  decoding="async"
                />
                <span className="story-album__shade" />
              </motion.button>
            </AnimatePresence>
          </div>
          <div className="story-album__caption">
            <div>
              <span>Chapter {String(activeIndex + 1).padStart(2, "0")}</span>
              <strong>{PHOTOS[activeIndex].title}</strong>
            </div>
            <small>
              {String(activeIndex + 1).padStart(2, "0")} —{" "}
              {String(TOTAL).padStart(2, "0")}
            </small>
          </div>
          <button
            className="story-album__nav story-album__nav--prev"
            type="button"
            onClick={() => paginate(-1)}
            aria-label="Previous photograph"
          >
            <ChevronLeft />
          </button>
          <button
            className="story-album__nav story-album__nav--next"
            type="button"
            onClick={() => paginate(1)}
            aria-label="Next photograph"
          >
            <ChevronRight />
          </button>
        </div>
        <p className="story-gallery__swipe">
          Swipe the photograph or thumbnails to see every moment
        </p>
        <div className="story-reel">
          <div className="story-reel__viewport">
            <div className="story-reel__track">
              {[0, 1].map((group) => (
                <div
                  key={group}
                  className="story-reel__group"
                  aria-hidden={group === 1 ? "true" : undefined}
                >
                  {PHOTOS.map((photo, index) => (
                    <motion.button
                      key={`${group}-${photo.id}`}
                      type="button"
                      className={`story-reel__item${index === activeIndex ? " is-active" : ""}`}
                      onClick={() => selectThumb(index)}
                      aria-label={`${index === activeIndex ? "Open" : "Show"} ${photo.title} photograph`}
                      whileTap={{ scale: 0.96 }}
                      tabIndex={group === 1 ? -1 : 0}
                    >
                      <img src={photo.src} alt="" loading="lazy" decoding="async" />
                      <span>{String(index + 1).padStart(2, "0")}</span>
                    </motion.button>
                  ))}
                </div>
              ))}
            </div>
          </div>
          <p>Ten moments · one beautiful story</p>
        </div>
      </motion.div>
      <div className="story-gallery__desktop-chapters" aria-hidden="true">
        <div className="story-gallery__chapter">
          <span>
            <Heart />
          </span>
          <div>
            <small>Chapter 01</small>
            <strong>Together</strong>
            <p>Where our journey began.</p>
          </div>
        </div>
        <div className="story-gallery__chapter">
          <span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 7h3l1.5-2h7L17 7h3v12H4Z" />
              <circle cx="12" cy="13" r="3.5" />
            </svg>
          </span>
          <div>
            <small>Chapter 02</small>
            <strong>Memories</strong>
            <p>Little moments, big memories.</p>
          </div>
        </div>
        <div className="story-gallery__chapter">
          <span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M18.5 7.5c-3.1 0-4.8 3-6.5 5.2-1.7 2.2-3.4 3.8-5.7 3.8a4.5 4.5 0 0 1 0-9c3.1 0 4.8 3 6.5 5.2 1.7 2.2 3.4 3.8 5.7 3.8a4.5 4.5 0 0 0 0-9Z" />
            </svg>
          </span>
          <div>
            <small>Chapter 03</small>
            <strong>Forever</strong>
            <p>A lifetime of togetherness.</p>
          </div>
        </div>
        <em>Every moment with you is my favorite story.</em>
      </div>
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D0906]/94 backdrop-blur-xl p-4"
            onClick={closeLightbox}
          >
            <button
              onClick={closeLightbox}
              className="gallery-lightbox__close fixed left-4 p-2.5 rounded-full bg-white/15 border border-white/30 text-white hover:bg-white/25 transition-colors z-[70] cursor-pointer shadow-lg backdrop-blur-md"
              aria-label="Close gallery"
            >
              <X className="w-5 h-5" />
            </button>
            <button
              onClick={(event) => {
                event.stopPropagation();
                lightboxPrev();
              }}
              className="absolute left-3 p-2.5 rounded-full bg-white/10 border border-white/20 text-white hover:bg-white/20 transition-colors z-20 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={(event) => {
                event.stopPropagation();
                lightboxNext();
              }}
              className="absolute right-3 p-2.5 rounded-full bg-white/10 border border-white/20 text-white hover:bg-white/20 transition-colors z-20 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            <AnimatePresence mode="wait">
              <motion.div
                key={lightboxIndex}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.2 }}
                className="relative max-w-xl w-full flex flex-col items-center"
                onClick={(event) => event.stopPropagation()}
              >
                <div className="bg-white p-3 pt-3 pb-5 rounded-md shadow-2xl max-w-full">
                  <img
                    src={PHOTOS[lightboxIndex].src}
                    alt={PHOTOS[lightboxIndex].title}
                    className="max-h-[75vh] w-full object-contain rounded-xs"
                    decoding="async"
                  />
                  <div className="mt-3 flex items-center justify-between px-2">
                    <span className="font-cormorant text-xl sm:text-2xl font-bold text-[#1A100B] tracking-wide">
                      {PHOTOS[lightboxIndex].title}
                    </span>
                    <span className="text-[#8B6508] text-xs font-cinzel font-bold">
                      {lightboxIndex + 1} / {TOTAL}
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;
