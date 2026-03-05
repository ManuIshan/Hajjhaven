"use client";

import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { FiArrowUpRight } from "react-icons/fi";
import { useRouter } from "next/navigation";
import "./ServiceHero1.css";

export default function ServiceHero1() {

const router = useRouter();

return (
<section className="hero3-section">
<Container>

<div className="hero3-header">
<h2>
Making your hajj journey seamless <br />
with dedicated services.
</h2>
<div className="gold-line-center"></div>
</div>

<Row>

<Col lg={4} md={6} className="mb-5">
<div
className="service-card"
onClick={()=>router.push("/service/pilgrimage")}
>
<div className="service-card-header">
<h5>Pilgrimage Guidance</h5>
<FiArrowUpRight className="arrow-icon"/>
</div>

<div className="service-image-wrapper">
<img src="/caro1.webp" className="service-image"/>
</div>
</div>
</Col>


<Col lg={4} md={6} className="mb-5">
<div
className="service-card"
onClick={()=>router.push("/service/visa")}
>
<div className="service-card-header">
<h5>Visa Assistance</h5>
<FiArrowUpRight className="arrow-icon"/>
</div>

<div className="service-image-wrapper">
<img src="/caro2.webp" className="service-image"/>
</div>
</div>
</Col>


<Col lg={4} md={6} className="mb-5">
<div
className="service-card"
onClick={()=>router.push("/service/transport")}
>
<div className="service-card-header">
<h5>Transportation Coordination</h5>
<FiArrowUpRight className="arrow-icon"/>
</div>

<div className="service-image-wrapper">
<img src="/caro3.webp" className="service-image"/>
</div>
</div>
</Col>


<Col lg={4} md={6} className="mb-5">
<div
className="service-card"
onClick={()=>router.push("/service/travel")}
>
<div className="service-card-header">
<h5>Travel Arrangements</h5>
<FiArrowUpRight className="arrow-icon"/>
</div>

<div className="service-image-wrapper">
<img src="/caro4.webp" className="service-image"/>
</div>
</div>
</Col>


<Col lg={4} md={6} className="mb-5">
<div
className="service-card"
onClick={()=>router.push("/service/accommodation")}
>
<div className="service-card-header">
<h5>Accommodation Support</h5>
<FiArrowUpRight className="arrow-icon"/>
</div>

<div className="service-image-wrapper">
<img src="/caro5.webp" className="service-image"/>
</div>
</div>
</Col>


<Col lg={4} md={6} className="mb-5">
<div
className="service-card"
onClick={()=>router.push("/service/health")}
>
<div className="service-card-header">
<h5>Health Services</h5>
<FiArrowUpRight className="arrow-icon"/>
</div>

<div className="service-image-wrapper">
<img src="/caro6.webp" className="service-image"/>
</div>
</div>
</Col>

</Row>

</Container>
</section>
);
}