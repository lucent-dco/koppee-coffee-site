import aboutImg from "../images/about.png";
import { FaCheck } from "react-icons/fa6";

const AboutUs = () => {
  return (
    <section className="h-auto w-full bg-[#fffbf2]">
      <div>
        <div>
          <div className="relative top-100 left-1/2 transform -translate-1/2 p-4 z-20 w-full sm:w-fit">
            <div className="w-0.5 h-24 my-4 mx-auto bg-secoundary"></div>
            <p className="text-center sm:text-3xl md:text-2xl text-secoundary font-regular tracking-widest mb-1">
              ABOUT US
            </p>
            <h2 className="text-center md:text-5xl sm:text-6xl text-4xl font-bold mb-2 text-primary">
              Serving Since 1950
            </h2>
            <div
              /*Row*/ className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl min-h-[500px] relative mt-3 px-4 mx-auto"
            >
              <div
                /*Column 1*/ className="w-full space-y-4 max-h-[200px] justify-center"
              >
                <p className="sm:text-5xl md:text-4xl text-primary font-bold mb-2">
                  Our Story
                </p>
                <p className="sm:text-xl md:text-1xl text-primary mb-1">
                  Eos kasd eos dolor vero vero, lorem stet diam rebum. Ipsum
                  amet sed vero dolor sea
                </p>
                <p className="font-light font-montserrat">
                  Takimata sed vero vero no sit sed, justo clita duo no duo amet
                  et, nonumy kasd sed dolor eos diam lorem eirmod. Amet sit amet
                  amet no. Est nonumy sed labore eirmod sit magna. Erat at est
                  justo sit ut. Labor diam sed ipsum et eirmod
                </p>
                <button className="bg-primary hover:bg-[#271e14] px-5 py-3 text-white font-semibold cursor-pointer font-montserrat">
                  Learn More
                </button>
              </div>
              <div
                /*Column 2*/ className="flex justify-center items-center h-full"
              >
                <img
                  src={aboutImg}
                  alt="aboutImg"
                  className="w-full max-w-full h-auto object-contain mx-auto"
                />
              </div>
              <div
                /*Colum 3*/ className="w-full space-y-4 max-h-[200px] justify-center"
              >
                <p className="sm:text-5xl md:text-4xl text-primary font-bold mb-2">
                  Our Vision
                </p>
                <p className="font-light font-montserrat">
                  Invidunt lorem justo sanctus clita. Erat lorem labore ea,
                  justo dolor lorem ipsum ut sed eos, ipsum et dolor kasd sit ea
                  justo. Erat justo sed sed diam. Ea et erat ut sed diam sea
                  ipsum est dolor
                </p>
                <ul className="space-y-2">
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
                <button className="bg-secoundary hover:bg-[#c68947] px-5 py-3 text-primary font-semibold cursor-pointer font-montserrat">
                  Learn More
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default AboutUs;
