import { motion } from "framer-motion";

const reveal = (delay = 0, offset = 18) => ({
  initial: { opacity: 0, y: offset, scale: 0.99 },
  whileInView: { opacity: 1, y: 0, scale: 1 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 1.05, delay, ease: [0.16, 1, 0.3, 1] },
});

const Footer = () => (
  <footer className="invitation-footer">
    <div className="invitation-footer__content">
      <motion.p className="invitation-footer__love" {...reveal(0)}>
        You will be warmly welcomed by Dinesh & JanaSakthi
      </motion.p>
    </div>
  </footer>
);

export default Footer;
