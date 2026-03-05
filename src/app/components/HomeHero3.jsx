"use client";

import React from "react";
import Image from "next/image";
import { Container, Row, Col, Button, Carousel } from "react-bootstrap";
import { FiArrowUpRight } from "react-icons/fi";
import "./HomeHero3.css";
import { useRouter } from "next/navigation";

export default function HomeHero3() {
  const router = useRouter();
  return (
    

    <section className="hero3-section">
      <Container>

        {/* HEADING */}
        <div className="hero3-header">
          <h2>
            Making your hajj journey seamless <br />
            with dedicated services.
          </h2>
          <div className="gold-line-center"></div>
        </div>

        {/* CAROUSEL */}
        <Carousel indicators={false} controls interval={null}>

          {/* SLIDE 1 */}
          <Carousel.Item>
            <Row>

              <Col lg={4} md={6} sm={12} className="mb-4">
                <div className="service-card">
                  <div className="service-card-header">
                    <h5>Pilgrimage Guidance</h5>
                    <FiArrowUpRight className="arrow-icon" />
                  </div>
                  <div className="service-image-wrapper">
                    <img
                      src="/caro1.webp"
                      alt="Pilgrimage Guidance"
                      className="service-image"
                    />
                  </div>
                </div>
              </Col>

              <Col lg={4} md={6} sm={12} className="mb-4">
                <div className="service-card">
                  <div className="service-card-header">
                    <h5>Visa Assistance</h5>
                    <FiArrowUpRight className="arrow-icon" />
                  </div>
                  <div className="service-image-wrapper">
                    <img
                      src="/caro2.webp"
                      alt="Visa Assistance"
                      className="service-image"
                    />
                  </div>
                </div>
              </Col>

              <Col lg={4} md={6} sm={12} className="mb-4">
                <div className="service-card">
                  <div className="service-card-header">
                    <h5>Transportation Coordination</h5>
                    <FiArrowUpRight className="arrow-icon" />
                  </div>
                  <div className="service-image-wrapper">
                    <img
                      src="/caro3.webp"
                      alt="Transportation"
                      className="service-image"
                    />
                  </div>
                </div>
              </Col>

            </Row>
          </Carousel.Item>

          {/* SLIDE 2 */}
          <Carousel.Item>
            <Row>

              <Col lg={4} md={6} sm={12} className="mb-4">
                <div className="service-card">
                  <div className="service-card-header">
                    <h5>Travel Arrangements</h5>
                    <FiArrowUpRight className="arrow-icon" />
                  </div>
                  <div className="service-image-wrapper">
                    <img
                      src="/caro4.webp"
                      alt="Travel Arrangements"
                      className="service-image"
                    />
                  </div>
                </div>
              </Col>

              <Col lg={4} md={6} sm={12} className="mb-4">
                <div className="service-card">
                  <div className="service-card-header">
                    <h5>Accommodation Support</h5>
                    <FiArrowUpRight className="arrow-icon" />
                  </div>
                  <div className="service-image-wrapper">
                    <img
                      src="/caro5.webp"
                      alt="Accommodation"
                      className="service-image"
                    />
                  </div>
                </div>
              </Col>

              <Col lg={4} md={6} sm={12} className="mb-4">
                <div className="service-card">
                  <div className="service-card-header">
                    <h5>Health Services</h5>
                    <FiArrowUpRight className="arrow-icon" />
                  </div>
                  <div className="service-image-wrapper">
                    <img
                      src="/caro6.webp"
                      alt="Health Services"
                      className="service-image"
                    />
                  </div>
                </div>
              </Col>

            </Row>
          </Carousel.Item>

        </Carousel>

        {/* BUTTON */}
        <div className="hero3-button-wrapper">
          <Button className="service-details-btn" onClick={() =>router.push("/service")}> 
            Click to Service Details
          </Button>
        </div>

      </Container>
    </section>
  );
}