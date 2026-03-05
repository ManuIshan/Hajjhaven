'use client';

import { motion } from 'framer-motion';
import './HomeHero1.css';

const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 1.5,
      ease: [0.22, 1, 0.36, 1],
      delay,
    },
  }),
};

export default function HomeHero1() {
  return (
    <section className="hero-section">

      {/* Trusted Partner Tagline */}
      <motion.div
        className="hero-tagline"
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        custom={0.1}
      >
        Your Trusted Partner for Hajj &amp; Umrah
      </motion.div>

      {/* Big HajjHaven Logo Image */}
      <motion.div
        className="hero-logo-wrapper"
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        custom={0.2}
      >
        <img src="/herologo.svg" alt="HajjHaven" />
      </motion.div>

      {/* Floating Center Image — on top of logo */}
      <motion.div
        className="hero-center-image-wrapper"
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        custom={0.75}
      >
        <img src="/herokaba.avif" alt="Kaaba" />

      </motion.div>

      {/* Bottom Left & Right Text */}
      <div className="hero-bottom-row">
        <motion.div
          className="hero-bottom-left"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.85}
        >
          <h3>All-Inclusive Travel &amp; <br /> Accommodation</h3>
          <p>
            From visa processing to premium hotel stays, we handle
            every detail of your sacred journey with care and expertise.
          </p>
        </motion.div>

        <motion.div
          className="hero-bottom-right"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.85}
        >
          <h3>Expert Guidance Throughout <br /> Your Journey</h3>
          <p>
            Our experienced guides provide spiritual support and
            practical assistance 24/7 to ensure your pilgrimage peace of mind.
          </p>
        </motion.div>
      </div>

    </section>
  );
}
