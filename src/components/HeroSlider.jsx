import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import "swiper/css";

const slides = [
  {
    eyebrow: "Summer 2025",
    title: "NEW COLLECTION",
    text: "We know how large objects will act, but things on a small scale.",
    image:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=85",
  },
  {
    eyebrow: "Find your everyday favorite",
    title: "STYLE THAT MOVES WITH YOU",
    text: "Thoughtful essentials and new-season pieces for every day.",
    image:
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=85",
  },
];

export function HeroSlider() {
  const { t } = useLanguage();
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
              <div className="relative flex min-h-[420px] w-full items-center overflow-hidden bg-cyan-500 sm:min-h-[500px] lg:min-h-[540px]">
                <img
                  alt=""
                  className="absolute inset-y-0 right-0 h-full w-[72%] object-cover object-[center_30%] sm:w-3/5"
                  src={slide.image}
                />
                <div className="relative mx-auto flex w-full max-w-[1200px] px-8 py-16 text-white sm:px-12 lg:px-16">
                  <div className="max-w-[58%] sm:max-w-md">
                    <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-white sm:text-sm">
                      {t(slide.eyebrow)}
                    </p>
                    <h1 className="text-3xl font-extrabold leading-tight tracking-wide sm:text-5xl">
                      {t(slide.title)}
                    </h1>
                    <p className="mt-5 max-w-sm text-xs leading-6 text-white sm:text-base">
                      {t(slide.text)}
                    </p>
                    <a
                      className="mt-7 inline-flex items-center justify-center rounded-md bg-emerald-500 px-6 py-3 text-xs font-bold uppercase text-white transition hover:bg-emerald-400 sm:px-8 sm:text-sm"
                      href="#products"
                    >
                      {t("Shop now")}
                    </a>
                  </div>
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
