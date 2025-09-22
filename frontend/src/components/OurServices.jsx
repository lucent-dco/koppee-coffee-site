import Service1 from "../images/service-1.jpg";
import Service2 from "../images/service-2.jpg";
import Service3 from "../images/service-3.jpg";
import Service4 from "../images/service-4.jpg";
import { FaTruck } from "react-icons/fa6";
import { FaCoffee } from "react-icons/fa";
import { FaAward } from "react-icons/fa";
import { FaTable } from "react-icons/fa";

const OurServices = () => {
  return (
    <section className="h-auto w-full bg-[#fffbf2]">
      <div>
        <div>
          <div className="relative top-100 left-1/2 transform -translate-1/2 p-4 z-20 w-full sm:w-fit">
            <div className="w-0.5 h-24 my-4 mx-auto bg-secoundary"></div>
            <p className="text-center sm:text-4xl md:text-3xl text-secoundary font-regular mb-1 tracking-widest">
              OUR SERVICES
            </p>
            <h2 className="text-center md:text-6xl sm:text-7xl text-5xl font-bold mb-3 text-primary">
              Fresh & Organic Beans
            </h2>

            <div
              /*Row*/ className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto"
            >
              <div /*Service 1*/ className="flex gap-4 items-center">
                <img
                  src={Service1}
                  alt="Service1"
                  className="w-50 h-50 object-cover"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <div className="bg-secoundary h-10 w-10 rounded-full flex items-center justify-center">
                      <FaTruck className="text-primary object-cover text-xl" />
                    </div>
                    <h3 className="font-regular sm:text-3xl md:text-2xl mb-1">
                      Fastest Door Delivery
                    </h3>
                  </div>

                  <p className="text-sm text-gray-600 mt-2 tracking-wide max-w-70">
                    Sit lorem ipsum et diam elitr est dolor sed duo. Guberg sea
                    et et lorem dolor sed est sit invidunt, dolore tempor diam
                    ipsum takima erat tempor
                  </p>
                </div>
              </div>

              <div /*Service 2*/ className="flex gap-4 items-center">
                <img
                  src={Service2}
                  alt="Service2"
                  className="w-50 h-50 object-cover"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <div className="bg-secoundary h-10 w-10 rounded-full flex items-center justify-center">
                      <FaCoffee className="text-primary object-cover text-xl" />
                    </div>
                    <h3 className="font-regular sm:text-3xl md:text-2xl mb-1">
                      Fresh Coffee Beans
                    </h3>
                  </div>

                  <p className="text-sm text-gray-600 mt-2 tracking-wide max-w-70">
                    Sit lorem ipsum et diam elitr est dolor sed duo. Guberg sea
                    et et lorem dolor sed est sit invidunt, dolore tempor diam
                    ipsum takima erat tempor
                  </p>
                </div>
              </div>

              <div /*Service 3*/ className="flex gap-4 items-center">
                <img
                  src={Service3}
                  alt="Service3"
                  className="w-50 h-50 object-cover"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <div className="bg-secoundary h-10 w-10 rounded-full flex items-center justify-center">
                      <FaAward className="text-primary object-cover text-xl" />
                    </div>
                    <h3 className="font-regular sm:text-3xl md:text-2xl mb-1">
                      Best Quality Coffee
                    </h3>
                  </div>

                  <p className="text-sm text-gray-600 mt-2 tracking-wide max-w-70">
                    Sit lorem ipsum et diam elitr est dolor sed duo. Guberg sea
                    et et lorem dolor sed est sit invidunt, dolore tempor diam
                    ipsum takima erat tempor
                  </p>
                </div>
              </div>

              <div /*Service 4*/ className="flex gap-4 items-center">
                <img
                  src={Service4}
                  alt="Service4"
                  className="w-50 h-50 object-cover"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <div className="bg-secoundary h-10 w-10 rounded-full flex items-center justify-center">
                      <FaTable className="text-primary object-cover text-xl" />
                    </div>
                    <h3 className="font-regular sm:text-3xl md:text-2xl mb-1">
                      Online Table Booking
                    </h3>
                  </div>

                  <p className="text-sm text-gray-600 mt-2 tracking-wide max-w-70">
                    Sit lorem ipsum et diam elitr est dolor sed duo. Guberg sea
                    et et lorem dolor sed est sit invidunt, dolore tempor diam
                    ipsum takima erat tempor
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default OurServices;
