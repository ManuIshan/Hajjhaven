"use client";

import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { useParams } from "next/navigation";
import "./ServiceDetails.css";

export default function ServicePage(){

const params = useParams();

const services = {

pilgrimage:{
title:"Pilgrimage Guidance",
image:"/caro1.webp"
},

visa:{
title:"Visa Assistance",
image:"/caro2.webp"
},

transport:{
title:"Transportation Coordination",
image:"/caro3.webp"
},

travel:{
title:"Travel Arrangements",
image:"/caro4.webp"
},

accommodation:{
title:"Accommodation Support",
image:"/caro5.webp"
},

health:{
title:"Health Services",
image:"/caro6.webp"
}

};

const data = services[params.type];

return(

<section className="service-details">

<Container>

<Row className="g-5 align-items-start">

{/* LEFT CONTENT */}

<Col lg={7}>

<h2>About our service details</h2>

<p>
Our services are carefully designed to support pilgrims throughout
their sacred journey. From travel arrangements to accommodation
and expert guidance, every step of the pilgrimage is organized
to ensure comfort, safety, and spiritual focus.
</p>

<ul>

<li>Experienced pilgrimage coordinators</li>
<li>Comprehensive travel planning</li>
<li>Accommodation close to holy sites</li>
<li>Transportation between sacred locations</li>
<li>Health and safety assistance</li>
<li>Guided rituals and spiritual support</li>
<li>24/7 support throughout the journey</li>
<li>Professional travel management</li>

</ul>

<p>
Our mission is to provide a smooth and peaceful pilgrimage experience
so that every pilgrim can focus entirely on their spiritual journey.
</p>

<img
src={data.image}
alt="service"
className="service-big-image"
/>

</Col>


{/* RIGHT FORM */}

<Col lg={5}>

<div className="service-form">

<h3>{data.title}</h3>

<Form>

<Form.Group className="mb-3">
<Form.Label>Name</Form.Label>
<Form.Control
type="text"
placeholder="Enter your name"
/>
</Form.Group>

<Form.Group className="mb-3">
<Form.Label>Email</Form.Label>
<Form.Control
type="email"
placeholder="Enter your e-mail"
/>
</Form.Group>

<Form.Group className="mb-4">
<Form.Label>Message</Form.Label>
<Form.Control
as="textarea"
rows={5}
placeholder="Write your message..."
/>
</Form.Group>

<Button className="service-submit">
Submit now
</Button>

</Form>

</div>

</Col>

</Row>

</Container>

</section>

);

}