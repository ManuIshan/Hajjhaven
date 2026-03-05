"use client";

import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { motion } from "framer-motion";
import "./ContactHero1.css";

export default function ContactHero1() {

const fadeUp = {
hidden:{opacity:0,y:60},
visible:{opacity:1,y:0,transition:{duration:0.8}}
};

return(

<section className="aboutHero1">

<Container>

<motion.div
className="aboutHero1-header"
variants={fadeUp}
initial="hidden"
whileInView="visible"
viewport={{once:true}}
>

<h2>
Send a message to get<br/>
your free quote
</h2>

<div className="gold-line-center"></div>

</motion.div>


<Row className="align-items-center g-5">

{/* FORM */}

<Col lg={7}>

<motion.div
variants={fadeUp}
initial="hidden"
whileInView="visible"
viewport={{once:true}}
>

<Form className="contact-form">

<Row>

<Col md={6}>
<Form.Group>
<Form.Label>Name</Form.Label>
<Form.Control placeholder="Enter your name"/>
</Form.Group>
</Col>

<Col md={6}>
<Form.Group>
<Form.Label>Last name</Form.Label>
<Form.Control placeholder="Enter your name"/>
</Form.Group>
</Col>

<Col md={6}>
<Form.Group>
<Form.Label>Phone number</Form.Label>
<Form.Control placeholder="Enter your number"/>
</Form.Group>
</Col>

<Col md={6}>
<Form.Group>
<Form.Label>Email</Form.Label>
<Form.Control placeholder="Enter your e-mail"/>
</Form.Group>
</Col>

<Col md={12}>
<Form.Group>
<Form.Label>Leave Us a Message</Form.Label>
<Form.Control
as="textarea"
rows={6}
placeholder="Write Your Message here..."
/>
</Form.Group>
</Col>

</Row>

<Button className="submit-btn">
Submit now
</Button>

</Form>

</motion.div>

</Col>


{/* IMAGE */}

<Col lg={5}>

<motion.div
className="contact-image"
variants={fadeUp}
initial="hidden"
whileInView="visible"
viewport={{once:true}}
>

<img
src="/contact.webp"
alt="Kaaba"
/>

</motion.div>

</Col>

</Row>

</Container>

</section>

)

}