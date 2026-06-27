import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";

const testimonials = [

{
name:"Member",
text:
"God transformed my life through the teachings of this ministry."
},

{
name:"Visitor",
text:
"My prayer request was answered after connecting with the church."
},

{
name:"Worshipper",
text:
"I have grown spiritually through the Word of God."
}

];

export default function TestimonialCarousel(){

return(

<section className="testimonial-section">

<div className="container">

<h2 className="text-center mb-5">

Testimonies

</h2>

<Swiper
slidesPerView={1}
loop={true}
autoplay={{
delay:4000
}}
>

{testimonials.map((item,index)=>(

<SwiperSlide key={index}>

<div className="testimonial-card">

<p>
"{item.text}"
</p>

<h5>
{item.name}
</h5>

</div>

</SwiperSlide>

))}

</Swiper>

</div>

</section>

);

}