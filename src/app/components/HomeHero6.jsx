"use client";

import { useState } from "react";
import "./HomeHero6.css";

export default function HomeHero6() {

const testimonials = [
{
avatar:"https://ui-avatars.com/api/?name=MI&background=111111&color=ffffff&size=120",
text:"My Hajj experience was truly life-changing. The team was incredibly supportive, ensuring everything went smoothly. I felt guided every step of the way.",
name:"Mohammed Ibrahim"
},

{
avatar:"https://ui-avatars.com/api/?name=AR&background=111111&color=ffffff&size=120",
text:"Everything was organized perfectly. From travel to accommodation, the entire pilgrimage was smooth and spiritually fulfilling.",
name:"Abdul Rahman"
},

{
avatar:"https://ui-avatars.com/api/?name=YK&background=111111&color=ffffff&size=120",
text:"The guidance and support provided during our Hajj journey made the experience unforgettable and deeply meaningful.",
name:"Yusuf Kareem"
}
];

const [index,setIndex] = useState(0);

const prev = () => {
setIndex((index - 1 + testimonials.length) % testimonials.length);
};

const next = () => {
setIndex((index + 1) % testimonials.length);
};

const user = testimonials[index];

return (

<section className="hero6-section">

<div className="hero6-container">

<h2 className="hero6-heading">
Read our pilgrims' testimonials <br/>
about their memorable hajj.
</h2>

<div className="hero6-line"></div>

<div className="hero6-navigation">

<span className="nav-btn" onClick={prev}>
Prev <span className="nav-divider">|</span>
</span>

<img
src={user.avatar}
alt="avatar"
className="hero6-avatar"
/>

<span className="nav-btn" onClick={next}>
<span className="nav-square"></span> Next
</span>

</div>

<p key={index} className="hero6-text">
{user.text}
</p>

<div className="hero6-signature">
{user.name}
</div>

</div>

</section>

);
}