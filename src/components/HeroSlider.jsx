import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

const slides = [
  {
    eyebrow: "Fresh picks, delivered",
    title: "GROCERIES DELIVERY",
    text: "Good food, thoughtful choices, and everyday favorites delivered to your door.",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=2000&q=85",
  },
  {
    eyebrow: "A little something special",
    title: "MAKE EVERY DAY TASTY",
    text: "Discover pantry staples and new flavors selected for your table.",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=2000&q=85",
  },
  {
    eyebrow: "Better basics, better living",
    title: "GOOD THINGS GROW HERE",
    text: "Shop fresh ingredients and feel-good finds for the whole family.",
    image:
      "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=2000&q=85",
  },
];

export function HeroSlider() {
  const swiperRef = useRef(null);
  const [activeSlide, setActiveSlide] = useState(0);

  return (
    <section aria-label="Featured offers" className="flex w-full">
      <div className="relative flex w-full">
        <Swiper
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          className="flex w-full"
          loop
          modules={[Autoplay]}
          onSlideChange={(swiper) => setActiveSlide(swiper.realIndex)}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
        >
          {slides.map((slide) => (
            <SwiperSlide className="flex" key={slide.title}>
              <div className="relative flex min-h-[440px] w-full items-center justify-center overflow-hidden bg-slate-800 sm:min-h-[520px] lg:min-h-[560px]">
                <img
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover"
                  src={slide.image}
                />
                <div className="absolute inset-0 bg-slate-950/55" />
                <div className="relative flex max-w-3xl flex-col items-center px-6 py-16 text-center text-white">
                  <p className="mb-4 text-sm font-bold uppercase tracking-[0.24em] text-white/85">
                    {slide.eyebrow}
                  </p>
                  <h1 className="text-4xl font-extrabold leading-tight tracking-wide sm:text-5xl lg:text-6xl">
                    {slide.title}
                  </h1>
                  <p className="mt-5 max-w-xl text-base leading-7 text-white/90 sm:text-lg">
                    {slide.text}
                  </p>
                  <a
                    className="mt-7 flex items-center justify-center rounded-md bg-sky-500 px-8 py-3 text-base font-bold text-white transition hover:bg-sky-400"
                    href="#products"
                  >
                    Start Now
                  </a>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <button
          aria-label="Previous slide"
          className="absolute left-3 top-1/2 z-10 flex -translate-y-1/2 text-white transition hover:text-sky-300 sm:left-8"
          onClick={() => swiperRef.current?.slidePrev()}
          type="button"
        >
          <ArrowLeft aria-hidden="true" size={30} />
        </button>
        <button
          aria-label="Next slide"
          className="absolute right-3 top-1/2 z-10 flex -translate-y-1/2 text-white transition hover:text-sky-300 sm:right-8"
          onClick={() => swiperRef.current?.slideNext()}
          type="button"
        >
          <ArrowRight aria-hidden="true" size={30} />
        </button>

        <div className="absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2">
          {slides.map((slide, index) => (
            <button
              aria-label={`Go to slide ${index + 1}`}
              aria-current={activeSlide === index ? "true" : undefined}
              className={`h-1 w-10 transition ${activeSlide === index ? "bg-white" : "bg-white/50"}`}
              key={slide.title}
              onClick={() => swiperRef.current?.slideToLoop(index)}
              type="button"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
