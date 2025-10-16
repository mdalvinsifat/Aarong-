import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';


// import required modules
import { Navigation } from 'swiper/modules';

export default function HomeSwiper() {
  return (
    <>
      <Swiper navigation={true} modules={[Navigation]} className="mySwiper">
        <SwiperSlide>
            <img src="https://aarong.com/_next/image?url=https%3A%2F%2Fmcprod.aarong.com%2Fmedia%2Fmageplaza%2Fbannerslider%2Fbanner%2Fimage%2Fd%2F-%2Fd-5-mb-post-puja-04-10-2025-sm.png&w=1200&q=75" alt="" srcset="" className='w-full' />
        </SwiperSlide>
  

       <SwiperSlide>
            <img src="https://aarong.com/_next/image?url=https%3A%2F%2Fmcprod.aarong.com%2Fmedia%2Fmageplaza%2Fbannerslider%2Fbanner%2Fimage%2Fd%2F-%2Fd-2-mb-post-puja-04-10-2025-sm.png&w=1920&q=75" alt="" srcset="" />
        </SwiperSlide>
  


       <SwiperSlide>
            <img src="https://aarong.com/_next/image?url=https%3A%2F%2Fmcprod.aarong.com%2Fmedia%2Fmageplaza%2Fbannerslider%2Fbanner%2Fimage%2Fd%2F-%2Fd-3-mb-post-puja-04-10-2025-sm.png&w=1920&q=75" alt="" srcset="" />
        </SwiperSlide>
  





       <SwiperSlide>
            <img src="https://aarong.com/_next/image?url=https%3A%2F%2Fmcprod.aarong.com%2Fmedia%2Fmageplaza%2Fbannerslider%2Fbanner%2Fimage%2Fd%2F-%2Fd-1-mb-post-puja-04-10-2025-sm.png&w=1920&q=75" alt="" srcset="" />
        </SwiperSlide>
  
    
      </Swiper>
    </>
  );
}
