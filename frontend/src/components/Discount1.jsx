import overlayBottomImg from "../images/overlay-bottom.png";
import overlayTopImg from "../images/overlay-top.png";
import bgImg from "../images/bg.jpg";

const discount1 = () => {
  return (
    <section className="h-auto w-full bg-[#fffbf2]">
      <div className="relative max-h-120 top-30 overflow-hidden">
        <div /*top paper*/ className="absolute top-0 z-20 flex w-full">
          <img
            src={overlayTopImg}
            alt="overlayImg"
            className="w-1/3 object-contain"
          />
          <img
            src={overlayTopImg}
            alt="overlayImg"
            className="w-1/3 object-contain"
          />
          <img
            src={overlayTopImg}
            alt="overlayImg"
            className="w-1/3 object-contain"
          />
        </div>

        <div className="absolute text-center text-white py-16 px-4 items-center justify-center top-1/2 left-1/2 transform -translate-1/2 p-4 z-20 w-full sm:w-fit">
          <h2 className="md:text-6xl sm:text-4xl text-2xl font-bold text-secoundary mb-2">
            50% OFF
          </h2>
          <h3 className="md:text-4xl sm:text-2xl text-xl font-bold mb-2">
            Sunday Special Offer
          </h3>
          <p className="md:text-2xl sm:text-xl mb-2">
            Only for Sunday from 1st Jan to 30th Jan 2045
          </p>

          <form className="flex flex-col sm:flex-row justify-center items-center py-8 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Your Email"
              className="bg-white px-4 py-4 w-full sm:w-auto text-black focus:outline-none"
            />
            <button
              type="submit"
              className="bg-secoundary hover:bg-[#c68947] text-black font-regular px-6 py-4 cursor-pointer"
            >
              Sign Up
            </button>
          </form>
        </div>

        <img
          src={bgImg}
          alt="bgImg"
          className="h-full w-full object-cover opacity-95"
        />

        <div /*bottom paper*/ className="absolute bottom-0 z-20 flex w-full">
          <img
            src={overlayBottomImg}
            alt="overlayImg"
            className="w-1/3 object-contain"
          />
          <img
            src={overlayBottomImg}
            alt="overlayImg"
            className="w-1/3 object-contain"
          />
          <img
            src={overlayBottomImg}
            alt="overlayImg"
            className="w-1/3 object-contain"
          />
        </div>

        <div className="bg-overlay h-full w-full absolute top-0 left-0 z-10"></div>
      </div>
    </section>
  );
};
export default discount1;
