"use client";

import { Container, Row, Col, Button } from "react-bootstrap";
import "./Home7.css";
import { useRouter } from "next/navigation";

export default function HomeHero7() {

const router = useRouter();

return (
<section className="hero7-section">

<Container className="hero7-container">

<div className="hero7-header">
<h2>
Choose the perfect hajj package <br />
for your spiritual journey
</h2>
<div className="hero7-line"></div>
</div>

<Row className="justify-content-center">

{/* CARD 1 */}

<Col lg={4} md={6}>
<div className="price-card">

<div className="price">₹2,10,000</div>

<div className="price-divider"></div>

<h3>Essential Hajj Package</h3>

<p>
Comfortable and reliable Hajj journey with essential services.
</p>

<ul>
<li>Accommodation near holy sites</li>
<li>Guided group tours</li>
<li>Daily halal meals</li>
<li>Airport transportation</li>
</ul>

<Button
className="price-btn"
onClick={()=>router.push("/package/essential")}
>
Booked Service
</Button>

</div>
</Col>


{/* CARD 2 */}

<Col lg={4} md={6}>
<div className="price-card">

<div className="price">₹3,20,000</div>

<div className="price-divider"></div>

<h3>Deluxe Hajj Package</h3>

<p>
Premium pilgrimage experience with personalized support.
</p>

<ul>
<li>All Essential Package features</li>
<li>Personal pilgrimage guide</li>
<li>Priority transportation</li>
<li>Health & wellness support</li>
</ul>

<Button
className="price-btn"
onClick={()=>router.push("/package/deluxe")}
>
Booked Service
</Button>

</div>
</Col>


{/* CARD 3 */}

<Col lg={4} md={6}>
<div className="price-card">

<div className="price-tag">
Per family of four
</div>

<div className="price">₹2,40,000</div>

<div className="price-divider"></div>

<h3>Family Hajj Package</h3>

<p>
Family-friendly package designed for comfort and guidance.
</p>

<ul>
<li>Family accommodations</li>
<li>Flexible meal plans</li>
<li>Special assistance support</li>
<li>Comfortable transport</li>
</ul>

<Button
className="price-btn"
onClick={()=>router.push("/package/family")}
>
Booked Service
</Button>

</div>
</Col>

</Row>

</Container>

</section>
);
}