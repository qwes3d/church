import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

export default function HeroSlider() {
  return (
    
    <Swiper
      modules={[Autoplay, Pagination]}
      autoplay={{ delay: 5000 }}
      pagination={{ clickable: true }}
      loop={true}
    >

      <SwiperSlide>
        <div className="hero-slide slide1">

          <div className="hero-content">

            <h1>
              Christ Awareness Bible Church Int'l
            </h1>

            <p>
              Teaching Christ, Winning Souls
            </p>

          </div>

        </div>
      </SwiperSlide>

      <SwiperSlide>
        <div className="hero-slide slide2">

          <div className="hero-content">

            <h1>
              Victors' Chapel
            </h1>

            <p>
              A Place Of Faith And Victory
            </p>

          </div>

        </div>
      </SwiperSlide>

      <SwiperSlide>
        <div className="hero-slide slide3">

          <div className="hero-content">

            <h1>
              Evangelizing The World
            </h1>

            <p>
              Through The Power Of God's Word
            </p>

          </div>

        </div>
      </SwiperSlide>

    </Swiper>
  );
}