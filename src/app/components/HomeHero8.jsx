"use client";

import { Container, Row, Col, Button } from "react-bootstrap";
import "./HomeHero8.css";

export default function HomeHero8(){
return(

<section className="hero8-section">

<Container>

<div className="hero8-header">

<h2>
Insights and stories to enrich <br/>
your hajj journey.
</h2>

<Button className="hero8-btn">
View more blog
</Button>

</div>


<Row className="g-4">

<Col lg={4} md={6}>

<div className="blog-card">

<img
src="/blog1.webp"
alt="blog"
/>

<h3>
Transformative Stories of Faith
from Recent Pilgrims
</h3>

<div className="blog-meta">

<span>Experiences</span>
<span>6 minutes</span>

</div>

</div>

</Col>


<Col lg={4} md={6}>

<div className="blog-card">

<img
src="/blog2.webp"
alt="blog"
/>

<h3>
Navigating the Sacred Sites
During Your Hajj
</h3>

<div className="blog-meta">

<span>Guides</span>
<span>7 minutes</span>

</div>

</div>

</Col>


<Col lg={4} md={6}>

<div className="blog-card">

<img
src="/blog3.webp"
alt="blog"
/>

<h3>
Staying Healthy During Your
Hajj Pilgrimage Journey
</h3>

<div className="blog-meta">

<span>Health</span>
<span>8 minutes</span>

</div>

</div>

</Col>

</Row>

</Container>

</section>

)
}