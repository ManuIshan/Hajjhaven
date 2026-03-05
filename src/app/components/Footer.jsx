"use client";

import { Container, Row, Col } from "react-bootstrap";
import { FaFacebookF, FaLinkedinIn, FaTwitter, FaInstagram } from "react-icons/fa";
import { HiChevronRight } from "react-icons/hi";
import "./Footer.css";

export default function Footer() {

return (

<footer className="footer-section">

<Container>

<Row className="footer-row">

{/* LEFT COLUMN */}

<Col lg={4} md={12}>

<img
src="/navlogo.svg"
alt="HajjHaven"
className="footer-logo"
/>

<p className="footer-desc">
Providing guidance and support for pilgrims travelling
for Hajj and Umrah with comfort and spiritual care.
</p>

<img
src="/footer.webp"
alt="kaaba"
className="footer-image"
/>

<p className="footer-credit">
Powered by <span>ManuIshan</span> | Designed by <span>Manu Ishan</span>
</p>

</Col>


{/* LINKS */}

<Col lg={3} md={6}>

<ul className="footer-links">

<li><HiChevronRight/> Home</li>
<li><HiChevronRight/> About</li>
<li><HiChevronRight/> Contact</li>
<li><HiChevronRight/> Service</li>

</ul>

</Col>


{/* BLOG LINKS */}

<Col lg={3} md={6}>

<ul className="footer-links">

<li><HiChevronRight/> Blog</li>
<li><HiChevronRight/> Package</li>
<li><HiChevronRight/> Blog details</li>
<li><HiChevronRight/> Service details</li>

</ul>

</Col>


{/* CONTACT */}

<Col lg={2} md={12}>

<p className="footer-address">

HajjHaven Travels <br/>
Chinnakada Road <br/>
Kollam, Kerala 691001 <br/>
India

</p>

<p className="footer-address">

+91 98765 43210 <br/>
info@hajjhaven.com

</p>

<div className="footer-social">

<FaFacebookF/>
<FaLinkedinIn/>
<FaTwitter/>
<FaInstagram/>

</div>

</Col>

</Row>

</Container>

</footer>

)

}