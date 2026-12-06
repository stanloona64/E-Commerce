import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import backgroundImage from "../assets/backgroundimage.png";
import backgroundImage2 from "../assets/backgroundimage2.png";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import "swiper/css";

const slides = [
  {
    title: "Vita Classic Product",
    text: "We know how large objects will act, but things on a small scale.",
    image: backgroundImage,
    price: "$16.48",
  },
  {
    title: "New Season, New Style",
    text: "Find the pieces that make every day feel a little more special.",
    image: backgroundImage2,
  },
];

export function SummerSlider() {
  const { t } = useLanguage();
  const swiperRef = useRef(null);
  const [activeSlide, setActiveSlide] = useState(0);

  return (
    <section aria-label="Summer 2025 collection" className="flex w-full">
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
              <div className="relative flex min-h-[420px] w-full items-center overflow-hidden bg-emerald-700 sm:min-h-[500px] lg:min-h-[540px]">
                <img
                  alt=""
                  className="absolute inset-y-0 right-0 h-full w-[72%] object-contain object-right-bottom sm:w-3/5 lg:w-1/2"
                  src={slide.image}
                />
                <div className="relative mx-auto flex w-full max-w-[1200px] px-8 py-16 text-white sm:px-12 lg:px-16">
                  <div className="relative z-10 max-w-[58%] sm:max-w-md">
                    <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] sm:text-sm">
                      {t("Summer 2025")}
                    </p>
                    <h2 className="text-3xl font-bold leading-tight sm:text-5xl">
                      {t(slide.title)}
                    </h2>
                    <p className="mt-5 max-w-sm text-xs leading-6 sm:text-base">
                      {t(slide.text)}
                    </p>
                    <div className="mt-7 flex flex-wrap items-center gap-5">
                      {slide.price && (
                        <span className="text-lg font-bold sm:text-xl">
                          {slide.price}
                        </span>
                      )}
                      <a
                        className="inline-flex items-center justify-center rounded-md bg-emerald-500 px-6 py-3 text-xs font-bold uppercase text-white transition hover:bg-emerald-400 sm:px-8 sm:text-sm"
                        href="#products"
                      >
                        {t("Shop now")}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <button
          aria-label="Previous summer offer"
          className="absolute left-3 top-1/2 z-10 flex -translate-y-1/2 text-white transition hover:text-emerald-200 sm:left-8"
          onClick={() => swiperRef.current?.slidePrev()}
          type="button"
        >
          <ArrowLeft aria-hidden="true" size={30} />
        </button>
        <button
          aria-label="Next summer offer"
          className="absolute right-3 top-1/2 z-10 flex -translate-y-1/2 text-white transition hover:text-emerald-200 sm:right-8"
          onClick={() => swiperRef.current?.slideNext()}
          type="button"
        >
          <ArrowRight aria-hidden="true" size={30} />
        </button>

        <div className="absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2">
          {slides.map((slide, index) => (
            <button
              aria-label={`Go to summer offer ${index + 1}`}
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
