"use client";

import { Button } from "react-bootstrap";
import { motion } from "framer-motion";
import "./HomeHero5.css";
import { useRouter } from "next/navigation";

export default function HomeHero5() {
  const router = useRouter();
  return (
    <section className="hero5-section">

      <motion.div
        className="hero5-container"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >

        {/* IMAGE */}
        <img
          src="/quran.webp"
          alt="Quran"
          className="hero5-image"
        />

        {/* CONTENT */}
        <div className="hero5-content">

          <h2>
            Book Your Hajj & <br />
            Umrah Package Now
          </h2>

          <div className="hero5-line"></div>

          <p>
            Sagittis est hac amet risus nunc vitae condimentum mauris.
          </p>

          <Button className="hero5-btn" onClick={() =>router.push('/service')}>
            Booked service
          </Button>

        </div>

      </motion.div>

    </section>
  );
}