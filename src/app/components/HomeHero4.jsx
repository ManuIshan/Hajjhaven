"use client";

import React, { useState } from "react";
import { Container, Row, Col, Carousel } from "react-bootstrap";
import { motion } from "framer-motion";
import "./HomeHero4.css";

export default function HomeHero4() {
  const [index, setIndex] = useState(0);

  const handleSelect = (selectedIndex) => {
    setIndex(selectedIndex);
  };

  const steps = [
    {
      number: "01",
      title: "Registration Process",
      text: "Erat lobortis sapien tempor pellentesque volutpat feugiat quis pellentesque. Mi id nunc dolor feugiat.",
      image: "/ca1.webp",
    },
    {
      number: "02",
      title: "Preparation Steps",
      text: "Vulputate ornare orci at eget in vivamus cras leo sed turpis vel vulputate eget condimentum non sed.",
      image: "/ca2.webp",
    },
    {
      number: "03",
      title: "Travel Arrangements",
      text: "Commodo dolor faucibus vitae viverra id. Dictum scelerisque dolor sapien urna nisl. Arcu id ultricies vitae enim bibendum.",
      image: "/ca3.webp",
    },
    {
      number: "04",
      title: "Pilgrimage Planning",
      text: "Quam libero augue in eu etiam est. Lacus diam aenean ac tortor condimentum aliquam varius at proin.",
      image: "/ca4.webp",
    },
  ];

  return (
    <section className="hero4-section">
      <Container>

        {/* HEADING */}
        <motion.div
          className="hero4-header"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          <h2>
            Navigating your hajj journey <br />
            with our Streamlined Process
          </h2>
          <div className="gold-line-center"></div>
        </motion.div>

        {/* CAROUSEL */}
        <Carousel
          activeIndex={index}
          onSelect={handleSelect}
          indicators={false}
          controls={false}
          interval={null}
        >
          {steps.map((step, i) => (
            <Carousel.Item key={i}>
              <motion.div
                className="step-wrapper"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="step-number">
                  <span className="line"></span>
                  {step.number}
                </div>

                <Row className="align-items-center">

                  {/* IMAGE */}
                  <Col lg={7} md={12}>
                    <div className="step-image-wrapper">
                      <img
                        src={step.image}
                        alt={step.title}
                        className="step-image"
                      />
                    </div>
                  </Col>

                  {/* CONTENT */}
                  <Col lg={5} md={12}>
                    <div className="step-content">
                      <h3>{step.title}</h3>
                      <div className="gold-line-small"></div>
                      <p>{step.text}</p>
                    </div>
                  </Col>

                </Row>
              </motion.div>
            </Carousel.Item>
          ))}
        </Carousel>

        {/* CUSTOM NAVIGATION */}
        <div className="hero4-navigation">
          <div onClick={() => setIndex(index === 0 ? 3 : index - 1)}>
            Prev
          </div>

          <div className="counter">
            {String(index + 1).padStart(2, "0")} / 04
          </div>

          <div onClick={() => setIndex(index === 3 ? 0 : index + 1)}>
            Next
          </div>
        </div>

      </Container>
    </section>
  );
}