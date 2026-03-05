"use client";

import { Container, Row, Col } from "react-bootstrap";
import { motion } from "framer-motion";
import "./AboutHero1.css";

export default function AboutHero1(){

const fadeUp = {
hidden:{opacity:0, y:60},
visible:{
opacity:1,
y:0,
transition:{duration:0.8}
}
};

return(

<section className="aboutHero1">

<Container>

<Row className="align-items-center g-5">

{/* LEFT CONTENT */}

<Col lg={6}>

<motion.div
variants={fadeUp}
initial="hidden"
whileInView="visible"
viewport={{ once:true }}
>

<h1 className="aboutHero1-title">
Pilgrims Reflect on Their
Journey to Mecca.
</h1>

<div className="aboutHero1-line"></div>

<p className="aboutHero1-intro">
Dic
tum pulvinar ornare nulla elit sit fames purus vitae donec.
Netus turpis mauris nulla aenean. Convallis feugiat
imperdiet magna est nunc.
</p>

</motion.div>


{/* TIMELINE */}

<motion.div
variants={fadeUp}
initial="hidden"
whileInView="visible"
viewport={{ once:true }}
>

<div className="timeline">

<div className="timeline-item">
<h4>1980</h4>
<p>
Etiam placerat elementum bibendum scelerisque orci
enim. Egestas odio tristique id morbi. Commodo tempus
rhoncus arcu dui netus.
</p>
</div>

<div className="timeline-item">
<h4>2000</h4>
<p>
Enim integer tempor sit lacus facilisis sit vivamus.
Vel adipiscing in faucibus mollis enim quisque
viverra posuere.
</p>
</div>

<div className="timeline-item">
<h4>2024</h4>
<p>
Tristique elit odio metus at. Amet a pretium felis
vitae. Turpis ut egestas pulvinar justo risus urna
nibh proin.
</p>
</div>

</div>

</motion.div>

</Col>


{/* RIGHT IMAGE */}

<Col lg={6}>

<motion.div
className="aboutHero1-imageWrapper"
variants={fadeUp}
initial="hidden"
whileInView="visible"
viewport={{ once:true }}
>

<img
src="/abouthero1.webp"
alt="Mecca"
/>

</motion.div>

</Col>

</Row>

</Container>

</section>

)

}