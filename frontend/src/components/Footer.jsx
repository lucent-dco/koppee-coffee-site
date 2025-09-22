import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
  FaPhoneAlt,
} from "react-icons/fa";
import { FaLocationDot, FaEnvelope } from "react-icons/fa6";
import overlayTopImg from "../images/overlay-top.png";
import bgImg from "../images/bg.jpg";

const Footer = () => {
  return (
    <footer className="h-auto w-full bg-[#fffbf2]">
      <div className="relative max-h-120 top-100 overflow-hidden">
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

        <div className="grid md:grid-cols-4 gap-8 mb-8 absolute transform text-white z-30 w-full sm:w-fit py-28 px-18 items-center justify-center text-lg">
          {/* Get in Touch */}
          <div>
            <h3 className="text-2xl tracking-widest font-semibold mb-4">
              GET IN TOUCH
            </h3>
            <p className="flex items-center gap-2 text-2sm font-light mb-4">
              <FaLocationDot /> 123 Street, New York, USA
            </p>
            <p className="flex items-center gap-2 text-2sm font-light mb-4">
              <FaPhoneAlt /> +012 345 67890
            </p>
            <p className="flex items-center gap-2 text-2sm font-light mb-4">
              <FaEnvelope /> info@example.com
            </p>
          </div>

          {/* Follow Us */}
          <div>
            <h3 className="text-2xl tracking-widest font-semibold mb-4">
              FOLLOW US
            </h3>
            <p className="mb-4 font-light text-2sm">
              Armet elitr vero magna sed ipsum sit kasd sea elitr lorem rebum
            </p>
            <div className="flex gap-3 cursor-pointer">
              <FaTwitter className="p-2 border w-12 h-12" />
              <FaFacebookF className="p-2 border w-12 h-12" />
              <FaLinkedinIn className="p-2 border w-12 h-12" />
              <FaInstagram className="p-2 border w-12 h-12" />
            </div>
          </div>

          {/* Open Hours */}
          <div>
            <h3 className="text-2xl tracking-widest font-semibold mb-4">
              OPEN HOURS
            </h3>
            <p className="font-regular text-2sm">
              MONDAY - FRIDAY
              <br />
              8.00 AM - 8.00 PM
            </p>
            <p className="font-regular text-2sm mt-4">
              SATURDAY - SUNDAY
              <br />
              2.00 PM - 8.00 PM
            </p>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-2xl tracking-widest font-semibold mb-4">
              NEWSLETTER
            </h3>
            <p className="font-light text-2sm mb-4">
              Armet elitr vero magna sed ipsum sit kasd sea elitr lorem rebum
            </p>
            <form className="flex flex-col sm:flex-row justify-center items-center ">
              <input
                type="email"
                placeholder="Your Email"
                className="bg-white px-6 py-2 w-full sm:w-auto text-sm text-black focus:outline-none"
              />
              <button
                type="submit"
                className="bg-secoundary hover:bg-[#c68947] text-black font-semibold text-sm whitespace-nowrap px-6 py-2 cursor-pointer"
              >
                Sign Up
              </button>
            </form>
          </div>
        </div>

        {/* Footer bottom */}
        <div className="border-t border-gray-700 pt-4 text-center text-xl absolute transform text-white z-30 w-full sm:w-fit bottom-3 items-center justify-center font-light px-125">
          <p>Copyright © Domain. All Rights Reserved.</p>
          <p>
            Designed by <span className="text-secoundary">HTML Codex</span>{" "}
            Distributed by <span className="text-secoundary">ThemeWagon</span>
          </p>
        </div>

        <img
          src={bgImg}
          alt="bgImg"
          className="h-full w-full object-cover opacity-95"
        />

        <div className="bg-overlay h-full w-full absolute top-0 left-0 z-10"></div>
      </div>
    </footer>
  );
};
export default Footer;
