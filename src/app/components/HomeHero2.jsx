"use client";

import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import "./HomeHero2.css";

const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: "easeOut" },
  },
};

const fadeLeft = {
  hidden: { opacity: 0, x: -80 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.9, ease: "easeOut" },
  },
};

const fadeRight = {
  hidden: { opacity: 0, x: 80 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.9, ease: "easeOut" },
  },
};

export default function HomeHero2() {
  const router = useRouter();

  return (
    <>
      {/* TOP HERO */}
      <section className="hero2-top">
        <Container>
          <motion.div
            className="hero2-top-content"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
          >
            <h1 className="hero2-main-heading">
              Begin Your Blessed <br /> Journey Today
            </h1>

            <Button
              className="hero2-book-btn"
              onClick={() => router.push("/service")}
            >
              Booked service
            </Button>
          </motion.div>
        </Container>
      </section>

      {/* SECOND SECTION */}
      <section className="homehero2-section">
        <Container>
          <Row className="align-items-center hero2-row">
            <Col lg={6} md={12} className="mb-4 mb-lg-0">
              <motion.div
                className="image-wrapper"
                variants={fadeLeft}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <img
                  src="/home2.webp"
                  alt="Hajj"
                  className="hero2-image img-fluid"
                />
              </motion.div>
            </Col>

            <Col lg={6} md={12}>
              <motion.div
                className="hero2-content"
                variants={fadeRight}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <h2 className="hero2-heading">
                  Our commitment to providing a meaningful hajj experience.
                </h2>

                <div className="gold-line"></div>

                <p className="hero2-text">
                  Ornare egestas fusce massa commodo gravida ac.
                </p>

                <p className="hero2-text">
                  Most pharetra luctus praesent faucibus orci ut lacus auctor.
                </p>

                <p className="hero2-text">
                  Allah euismod tellus dictum sed sit neque.
                </p>

                <Button
                  className="hero2-btn"
                  onClick={() => router.push("/about")}
                >
                  More about us
                </Button>
              </motion.div>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
}