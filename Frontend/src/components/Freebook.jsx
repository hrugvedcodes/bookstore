import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import list from "../../public/list.json";
import Cards from "./Cards";

const Freebook = () => {
  const freebook = list.filter((data) => data.price === 0);

  return (
    <div className="my-12">
      <h1 className="text-4xl font-logo mb-10 text-center">
        HERE ARE THE FREE BOOKS FOR YOU
      </h1>

      <Swiper
        modules={[Navigation, Pagination]}
        navigation
        pagination={{ clickable: true }}
        loop
        spaceBetween={30}
        breakpoints={{
          320: { slidesPerView: 1.1 },
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        className="pb-12"
      >
        {freebook.map((book) => (
          <SwiperSlide key={book.id}>
            <Cards item={book} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Freebook;
