import { useSwiper } from "swiper/react";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa6";

const SwiperNavButton = () => {
  const swiper = useSwiper();
  return (
    <>
      <button
        className="hidden text-white cursor-pointer text-3xl absolute top-1/2 left-20 transform -translate-y-1/2 lg:block font-bold z-20"
        onClick={() => swiper.slidePrev()}
      >
        <FaAngleLeft />
      </button>
      <button
        className="hidden text-white cursor-pointer text-3xl absolute top-1/2 right-20 transform -translate-y-1/2 lg:block font-bold z-20"
        onClick={() => swiper.slideNext()}
      >
        <FaAngleRight />
      </button>
    </>
  );
};
export default SwiperNavButton;
