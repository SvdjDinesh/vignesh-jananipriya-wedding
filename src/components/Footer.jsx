import { motion } from "framer-motion";
import { Heart, MessageCircle } from "lucide-react";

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
        You will be warmly welcomed by Kabir, Nisha, Dev Malhotra, Priya Shah
        &amp; little Tara
      </motion.p>
      <motion.div className="invitation-footer__credit" {...reveal(0.1)}>
        <span>Made with</span>
        <Heart aria-hidden="true" />
        <span>by</span>
        <strong>ZubizoArt</strong>
      </motion.div>
      <motion.a
        className="invitation-footer__create"
        href="https://api.whatsapp.com/send/?phone=918124548133&text=Hi%21+I%27d+like+to+create+my+own+premium+digital+invitation&type=phone_number&app_absent=0"
        target="_blank"
        rel="noopener noreferrer"
        {...reveal(0.18, 10)}
      >
        <MessageCircle aria-hidden="true" />
        <span>Create your own invitation</span>
      </motion.a>
    </div>
  </footer>
);

export default Footer;
