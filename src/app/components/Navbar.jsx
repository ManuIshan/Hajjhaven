'use client';

import { useState, useEffect } from 'react';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import './Navbar.css';
import Link from 'next/link';

export default function HajjNavbar() {
  const [cartCount] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null; 
  }

  return (
    <Navbar expand="lg" fixed="top" className="hajj-navbar">
      <Container fluid="xxl">

        {/* Logo */}
        <Navbar.Brand href="/">
          <img src="/navlogo.svg" alt="HajjHaven Logo" />
        </Navbar.Brand>

        {/* Mobile Toggle */}
        <Navbar.Toggle aria-controls="hajj-navbar-nav" />

        {/* Nav Links + Right Section */}
        <Navbar.Collapse id="hajj-navbar-nav">
          <Nav className="mx-auto hajj-nav satoshi">
            <Nav.Link href="/" className="active">Home</Nav.Link>
            <Nav.Link href="/about">About</Nav.Link>
            <Nav.Link href="/service">Service</Nav.Link>
            <Nav.Link href="/contact">Contact</Nav.Link>
            <Nav.Link href="/package">Package</Nav.Link>
          </Nav>

          <div className="right-section">

            {/* Cart Icon */}
            <div className="cart-icon-wrapper">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.8}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-1.5 6h13M9 19a1 1 0 100 2 1 1 0 000-2zm8 0a1 1 0 100 2 1 1 0 000-2z"
                />
              </svg>
              <span>{cartCount}</span>
            </div>

            {/* Contact Us Button */}
            <Button className="contact-btn">Contact us</Button>

          </div>
        </Navbar.Collapse>

      </Container>
    </Navbar>
  );
}
