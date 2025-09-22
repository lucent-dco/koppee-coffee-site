import overlayBottomImg from "../images/overlay-bottom.png";
import overlayTopImg from "../images/overlay-top.png";
import bgImg from "../images/bg.jpg";
import { FaCheck } from "react-icons/fa6";

const Discount2 = () => {
  return (
    <section className="h-auto w-full bg-[#fffbf2]">
      <div className="relative left-50 max-h-190  max-w-280 top-50 overflow-hidden">
        <div /*top paper*/ className="absolute top-0 z-40 flex w-full">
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

        <div className="absolute text-left text-white py-16 px-4 max-w-120 top-75 left-70 transform -translate-1/2 p-4 z-20 w-full sm:w-fit mt-6">
          <h2 className="md:text-6xl sm:text-4xl text-2xl font-bold text-secoundary mb-2">
            30% OFF
          </h2>
          <h3 className="md:text-4xl sm:text-2xl text-xl font-bold mb-2">
            For Online Reservation
          </h3>
          <p className="md:text-xl mb-1 font-light">
            Lorem justo clita erat lorem labore ea, justo dolor lorem ipsum ut
            sed eos, ipsum et dolor kasd sit ea justo. Erat justo sed sed diam.
            Ea et erat ut sed diam sea
          </p>
          <ul className="space-y-4 mt-6">
            <li className="flex items-center gap-2">
              <FaCheck className="text-2xl text-secoundary" />
              Lorem ipsum dolor sit amet
            </li>
            <li className="flex items-center gap-2">
              <FaCheck className="text-2xl text-secoundary" />
              Lorem ipsum dolor sit amet
            </li>
            <li className="flex items-center gap-2">
              <FaCheck className="text-2xl text-secoundary" />
              Lorem ipsum dolor sit amet
            </li>
          </ul>
        </div>

        <div className="absolute w-140 h-160 mx-auto bg-primary left-140 text-white flex flex-col items-center justify-center gap-2 z-20">
          <h2 className="text-3xl font-bold mb-6">Book Your Table</h2>
          <form className="flex flex-col w-120 gap-4">
            <input
              type="text"
              placeholder="Name"
              className="bg-transparent border border-secoundary px-4 py-2 outline-none"
            />
            <input
              type="email"
              placeholder="Email"
              className="bg-transparent border border-secoundary px-4 py-2 outline-none"
            />
            <input
              type="text"
              placeholder="Date"
              className="bg-transparent border border-secoundary px-4 py-2 outline-none"
            />
            <input
              type="text"
              placeholder="Time"
              className="bg-transparent border border-secoundary px-4 py-2 outline-none"
            />
            <select className="bg-transparent border border-secoundary px-4 py-2 outline-none text-white">
              <option value="" disabled selected className="text-gray-400">
                Person
              </option>
              <option value="1" className="text-black ">
                1 Person
              </option>
              <option value="2" className="text-black">
                2 People
              </option>
              <option value="3" className="text-black">
                3 People
              </option>
              <option value="4" className="text-black">
                4 People
              </option>
            </select>
            <button
              type="submit"
              className="bg-secoundary hover:bg-[#c68947] text-black font-medium py-2 mt-2"
            >
              Book Now
            </button>
          </form>
        </div>

        <img
          src={bgImg}
          alt="bgImg"
          className="h-full w-full object-cover opacity-95"
        />

        <div /*bottom paper*/ className="absolute bottom-0 z-40 flex w-full">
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
export default Discount2;
