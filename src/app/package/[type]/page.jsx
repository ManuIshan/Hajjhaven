"use client";

import { use } from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import "./package.css";

export default function PackagePage({ params }) {
  const { type } = use(params);

  const packages = {
    essential: {
      title: "Essential Hajj Package",
      price: "₹2,10,000",
      features: [
        "Accommodation near holy sites",
        "Guided group tours",
        "Daily halal meals",
        "Airport transportation"
      ]
    },

    deluxe: {
      title: "Deluxe Hajj Package",
      price: "₹3,20,000",
      features: [
        "All Essential Package features",
        "Personal pilgrimage guide",
        "Priority transportation",
        "Health & wellness support"
      ]
    },

    family: {
      title: "Family Hajj Package",
      price: "₹2,40,000",
      features: [
        "Family accommodations",
        "Flexible meal plans",
        "Special assistance support",
        "Comfortable transport"
      ]
    }
  };

  const data = packages[type];

  return (
    <section className="package-page">
      <Container>
        <Row className="g-5 align-items-start">
          {/* LEFT CONTENT */}
          <Col lg={7}>
            <h1 className="package-title">{data.title}</h1>

            <p className="package-desc">
              Our carefully designed package ensures a comfortable and spiritually fulfilling pilgrimage journey. 
              Every service is planned to support pilgrims throughout their sacred journey.
            </p>

            <h3 className="package-subtitle">
              About this plan
            </h3>

            <p className="package-desc">
              This package includes accommodation near holy sites, guided pilgrimage support,
              transportation services and experienced assistance for a peaceful journey.
            </p>

            <ul className="package-list">
              {data.features.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>

            <p className="package-desc">
              Our mission is to provide a seamless pilgrimage experience with comfort,
              guidance and spiritual focus.
            </p>

            <img
              src="/footer.webp"
              className="package-image"
              alt="Kaaba"
            />
          </Col>

          {/* RIGHT CARD */}
          <Col lg={5}>
            <div className="package-card">
              <h4>Get Your Package Now</h4>

              <p>
                Secure your pilgrimage journey with trusted services and dedicated support.
              </p>

              <div className="price-divider"></div>

              <div className="package-price">
                {data.price}
              </div>

              <ul>
                {data.features.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>

              <Button className="package-btn">
                Add to Cart
              </Button>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
