import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const BASE = import.meta.env.BASE_URL;

const OPEN_DURATION = 1.8;

const IntroSplash = ({ showSplash, onOpening, onInteractionReady, onOpen }) => {
  const [isOpening, setIsOpening] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showLoadingHint, setShowLoadingHint] = useState(false);

  const handleOpen = async () => {
    if (isOpening || isLoading) return;
    setIsLoading(true);
    const hintTimer = window.setTimeout(() => setShowLoadingHint(true), 180);
    const heroSrc = window.matchMedia("(min-width: 900px)").matches
      ? `${BASE}assets/optimized/backgrounds/hero-desktop.webp`
      : `${BASE}assets/optimized/backgrounds/hero-mobile.webp`;
    const preloadHero = new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        img
          .decode?.()
          .catch(() => void 0)
          .finally(resolve);
      };
      img.onerror = () => resolve();
      img.src = heroSrc;
      if (img.complete) resolve();
    });
    await Promise.race([
      preloadHero,
      new Promise((resolve) => window.setTimeout(resolve, 1400)),
    ]);
    window.clearTimeout(hintTimer);
    setShowLoadingHint(false);
    setIsLoading(false);
    setIsOpening(true);
    onOpening();
    setTimeout(() => {
      onInteractionReady();
    }, 950);
    setTimeout(() => {
      onOpen();
    }, 1900);
  };

  return (
    <AnimatePresence>
      {showSplash && (
        <motion.button
          type="button"
          aria-label={
            isLoading
              ? "Loading invitation"
              : isOpening
                ? "Opening invitation"
                : "Open wedding invitation"
          }
          aria-busy={isLoading || isOpening}
          initial={{ opacity: 1 }}
          animate={{
            backgroundColor: isOpening
              ? "rgba(250, 246, 240, 0)"
              : "rgba(246, 235, 218, 1)",
          }}
          exit={{ opacity: 0 }}
          transition={{
            duration: isOpening ? 0.25 : 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{ pointerEvents: isOpening ? "none" : "auto" }}
          onClick={handleOpen}
          className="intro-splash fixed inset-0 z-50 flex w-full appearance-none items-center justify-center overflow-hidden border-0 bg-[#F6EBDA] p-0 text-[#3B281A] select-none cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#B9802E]"
        >
          <div
            className="intro-envelope-stage relative w-full h-full max-w-md mx-auto flex flex-col justify-between items-center bg-transparent overflow-hidden shadow-2xl"
            style={{ perspective: "1400px" }}
          >
            <motion.div
              initial={{ opacity: 1 }}
              animate={isOpening ? { opacity: 0 } : { opacity: 1 }}
              transition={{
                duration: 0.14,
                delay: isOpening ? 0.06 : 0,
                ease: "easeOut",
              }}
              style={{
                backgroundImage: `url('${BASE}assets/optimized/intro/envelope-split.webp')`,
                willChange: "opacity",
              }}
              className="intro-envelope-art absolute inset-0 z-20 pointer-events-none bg-cover bg-center"
            />
            <motion.div
              initial={{ y: 0 }}
              animate={isOpening ? { y: "-108%" } : { y: 0 }}
              transition={{
                delay: isOpening ? 0.08 : 0,
                duration: OPEN_DURATION,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{
                backgroundImage: `url('${BASE}assets/optimized/intro/envelope-top-v.webp')`,
                willChange: "transform",
              }}
              className="intro-envelope-art absolute inset-0 z-10 pointer-events-none bg-cover bg-center transform-gpu"
            />
            <motion.div
              initial={{ y: 0 }}
              animate={isOpening ? { y: "108%" } : { y: 0 }}
              transition={{
                delay: isOpening ? 0.08 : 0,
                duration: OPEN_DURATION,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{
                backgroundImage: `url('${BASE}assets/optimized/intro/envelope-bottom-v.webp')`,
                willChange: "transform",
              }}
              className="intro-envelope-art absolute inset-0 z-10 pointer-events-none bg-cover bg-center transform-gpu"
            />
            <motion.div
              className="intro-warm-wash absolute inset-0 z-[25] pointer-events-none"
              animate={{ opacity: isOpening ? 0 : 1 }}
              transition={{ duration: 0.16, ease: "easeOut" }}
            />
            {showLoadingHint && (
              <motion.span
                className="intro-loading"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                aria-live="polite"
              >
                <i aria-hidden="true" />
                Loading invitation…
              </motion.span>
            )}
            <div className="intro-envelope-content relative z-30 w-full h-full pt-10 pb-6 px-6 flex flex-col justify-between items-center text-center pointer-events-none">
              <motion.div
                animate={isOpening ? { y: "-108vh" } : { y: 0 }}
                transition={{
                  delay: isOpening ? 0.08 : 0,
                  duration: OPEN_DURATION,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex flex-col items-center space-y-3 pt-1 origin-top w-full"
              >
                <motion.div
                  initial={{ y: -10, scale: 0.92, opacity: 0 }}
                  animate={{ y: 0, scale: 1, opacity: 1 }}
                  transition={
                    isOpening
                      ? { duration: 0 }
                      : { duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }
                  }
                  style={{ willChange: "transform, opacity" }}
                  className="flex items-center justify-center pt-1 pb-1 z-30 pointer-events-none transform-gpu"
                >
                  <img
                    src={`${BASE}assets/optimized/intro/logo.webp`}
                    alt="Monogram Logo"
                    className="intro-monogram h-16 sm:h-20 w-auto object-contain"
                  />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: isOpening ? 0 : 0.9,
                    delay: isOpening ? 0 : 0.38,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{ willChange: "transform, opacity" }}
                  className="flex flex-col items-center space-y-3 w-full transform-gpu"
                >
                  <div className="flex items-center justify-center gap-3 w-full px-4">
                    <span className="w-6 h-px bg-[#B77D27]/65" />
                    <span className="font-cinzel text-xs sm:text-sm tracking-[0.42em] text-[#95601A] uppercase font-bold">
                      14 December 2026
                    </span>
                    <span className="w-6 h-px bg-[#B77D27]/65" />
                  </div>
                  <div className="flex flex-col items-center justify-center space-y-0.5 pt-2 w-full">
                    <h1 className="font-cormorant text-5xl sm:text-6xl text-[#68401A] font-semibold tracking-[0.015em] leading-none text-center w-full">
                      Vignesh
                    </h1>
                    <div className="w-full flex justify-center items-center my-2">
                      <span className="font-cinzel text-[10px] sm:text-xs tracking-[0.34em] text-[#A56B18] font-semibold uppercase">
                        And
                      </span>
                    </div>
                    <h1 className="font-cormorant text-5xl sm:text-6xl text-[#68401A] font-semibold tracking-[0.015em] leading-none text-center w-full">
                      Jananipriya
                    </h1>
                  </div>
                </motion.div>
              </motion.div>
              <motion.div
                initial={{ opacity: 1, y: 0 }}
                animate={isOpening ? { opacity: 1, y: "108vh" } : { opacity: 1, y: 0 }}
                transition={{
                  delay: isOpening ? 0.08 : 0,
                  duration: OPEN_DURATION,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ willChange: "transform, opacity" }}
                className="flex flex-col items-center pb-6 sm:pb-8 origin-bottom w-full transform-gpu"
              >
                <motion.div
                  className="space-y-1 text-center"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.72, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="font-cormorant text-sm sm:text-base tracking-[0.32em] text-[#95601A] uppercase font-bold">
                    INVITE YOU TO CELEBRATE
                  </p>
                  <p className="font-cinzel text-[10px] sm:text-[11px] tracking-[0.32em] text-[#59402E] uppercase font-semibold">
                    OUR WEDDING DAY
                  </p>
                </motion.div>
                <motion.div
                  className="mt-4 pt-2 flex items-center justify-center"
                  initial={{ opacity: 0, y: 10, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.85, delay: 0.92, ease: [0.22, 1, 0.36, 1] }}
                >
                  <img
                    src={`${BASE}assets/optimized/intro/leaf.webp`}
                    alt="Botanical Leaf Accent"
                    className="intro-leaf w-28 sm:w-36 h-auto object-contain opacity-90"
                  />
                </motion.div>
              </motion.div>
            </div>
          </div>
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default IntroSplash;
