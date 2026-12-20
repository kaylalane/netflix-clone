import { useEffect, useState } from "react";
import Item from "./Item";
import getRandomTitles from "./GetRandomItem";
import { useMemo } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Mousewheel, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/bundle";

export default function Row({ currentTitles, rowTitle, isRandomTitles }) {
  const prepend2 = () => {
    swiperRef.prependSlide([
      '<div class="swiper-slide">Slide ' + --prependNumber + '</div>',
      '<div class="swiper-slide">Slide ' + --prependNumber + '</div>',
    ]);
  };

  const prepend = () => {
    swiperRef.prependSlide(
      '<div class="swiper-slide">Slide ' + --prependNumber + '</div>'
    );
  };

  const append = () => {
    swiperRef.appendSlide(
      '<div class="swiper-slide">Slide ' + ++appendNumber + '</div>'
    );
  };

  const append2 = () => {
    swiperRef.appendSlide([
      '<div class="swiper-slide">Slide ' + ++appendNumber + '</div>',
      '<div class="swiper-slide">Slide ' + ++appendNumber + '</div>',
    ]);
  };


  const [currentTitlesPosition, setCurrentTitlesPosition] = useState(0);
  const [titles, setTitles] = useState(currentTitles);
  let [isOpen, setIsOpen] = useState(false);


  var currentlyShowing = useMemo(() => {
    titles.slice(currentTitlesPosition, currentTitlesPosition + 5);
  }, [currentTitlesPosition, titles]);

  useEffect(() => {
    if (isRandomTitles) {
      setTitles(getRandomTitles(currentTitles, 10));
    }
  }, [currentTitles, isRandomTitles, currentTitlesPosition]);

  return (
    <div className="slider-container">
      <h2 className=" text-red-600">{rowTitle}</h2>
      <div className="relative">
        <div className=" overflow-hidden ">
          <Swiper 
          onSwiper={(swiper) => setCurrentTitlesPosition(swiper.activeIndex)}
          modules={[Mousewheel, Pagination, Navigation]} 
          spaceBetween={0} 
          slidesPerView={4} 
          mousewheel={true}
          navigation={true}
          grabCursor={true}
          keyboard={{
          enabled: true,
        }}
      
        breakpoints={{
          640: {
            slidesPerView: 2,
            spaceBetween: 20,
          },
          768: {
            slidesPerView: 4,
            spaceBetween: 40,
          },
          1400: {
            slidesPerView: 6,
            spaceBetween: 50,
          },
        }}
          >
            {titles.map((title) => (
              <SwiperSlide key={title.title}>
                <Item
                  title={title}
                  key={title.title}
                  onShow={() => setIsOpen(true)}
                />
              </SwiperSlide>
            ))}
            
          </Swiper>
       
        </div>
      </div>
    </div>
  );
}
