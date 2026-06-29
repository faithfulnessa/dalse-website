import React from "react";
import Hero from "./component/Hero";
// import Swiper from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";

function Home() {
  return (
    <>
      <section className="Hero-Container">
        <Swiper>
          <SwiperSlide>
            <div>
              <p>first div </p>
              <div>
                <p>second div</p>
                <div>
                  <p>third div</p>
                  <h1>Growth Partner</h1>
                  <p>
                    we are a team of professionals, ready to help you grow your
                    business , you can count on us to provide the support and
                    guidance you need to succeed in today's competitive market.
                  </p>
                  <div>
                    <button>Read More</button>
                    <button>Contact Us</button>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </section>
    </>
  );
}

export default Home;
