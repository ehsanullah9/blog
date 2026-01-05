"use client"

import Image from "next/image"
import { Swiper, SwiperSlide } from "swiper/react"

// Swiper styles
import "swiper/css"
import "swiper/css/effect-fade"
import "swiper/css/navigation"
import "swiper/css/pagination"

// Swiper modules
import { EffectFade, Navigation, Pagination, Autoplay } from "swiper/modules"

const slides = [
  "https://swiperjs.com/demos/images/nature-1.jpg",
  "https://swiperjs.com/demos/images/nature-2.jpg",
  "https://swiperjs.com/demos/images/nature-3.jpg",
  "https://swiperjs.com/demos/images/nature-4.jpg",
]

export default function Slider() {
  return (
    <Swiper
      modules={[EffectFade, Navigation, Pagination, Autoplay]}
      effect="fade"
      navigation
      speed={4000} // ⬅️ animation speed (ms)
      autoplay={{
        delay: 4000, // ⬅️ change slide every 4 seconds
        disableOnInteraction: false,
      }}
      pagination={{ clickable: true }}
      spaceBetween={30}
      className="w-full border"
    >
      {slides.map((src, index) => (
        <SwiperSlide key={index}>
          <div className="relative w-full h-100 md:h-125">
            <Image
              src={src}
              alt={`Slide ${index + 1}`}
              fill
              className="object-cover"
              priority={index === 0}
            />
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  )
}
