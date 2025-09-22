import { FaLocationDot } from "react-icons/fa6";
import { FaPhoneAlt } from "react-icons/fa";
import { MdOutlineMail } from "react-icons/md";

const ContactUs = () => {
  return (
    <section className="h-auto w-full bg-[#fffbf2]">
      <div>
        <div>
          <div className="relative top-120 left-1/2 transform -translate-1/2 p-4 z-20 w-full sm:w-fit">
            <div className="w-0.5 h-24 my-4 mx-auto bg-secoundary"></div>
            <p className="text-center sm:text-3xl md:text-2xl text-secoundary font-regular tracking-widest mb-1">
              CONTACT US
            </p>
            <h2 className="text-center md:text-5xl sm:text-6xl text-4xl font-bold mb-2 text-primary">
              Feel Free to Contact
            </h2>

            {/* Contact Info */}
            <div className="max-w-5xl mx-auto text-center mt-16 mb-12 grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="justify-center items-center flex flex-col">
                <div className="text-3xl mb-2 text-secoundary">
                  <FaLocationDot />
                </div>
                <h3 className="md:text-2xl sm:text-3xl text-xl font-semibold">
                  Address
                </h3>
                <p className="text-gray-600">123 Street, New York, USA</p>
              </div>
              <div className="justify-center items-center flex flex-col">
                <div className="text-3xl mb-2 text-secoundary">
                  <FaPhoneAlt />
                </div>
                <h3 className="md:text-2xl sm:text-3xl text-xl font-semibold">
                  Phone
                </h3>
                <p className="text-gray-600">+012 345 6789</p>
              </div>
              <div className="justify-center items-center flex flex-col">
                <div className="text-3xl mb-2 text-secoundary">
                  <MdOutlineMail />
                </div>
                <h3 className="md:text-2xl sm:text-3xl text-xl font-semibold">
                  Email
                </h3>
                <p className="text-gray-600">info@example.com</p>
              </div>
            </div>

            {/* Map + Form */}
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Google Map Embed */}
              <div>
                <iframe
                  className="w-full h-[400px] border-none"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d387190.27991439544!2d-74.2598676886379!3d40.69767006340948!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2ske!4v1633333933333!5m2!1sen!2ske"
                  allowFullScreen=""
                  loading="lazy"
                ></iframe>
              </div>

              {/* Contact Form */}
              <form className="space-y-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full border border-gray-300 p-3"
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full border border-gray-300 p-3"
                />
                <input
                  type="text"
                  placeholder="Subject"
                  className="w-full border border-gray-300 p-3"
                />
                <textarea
                  placeholder="Message"
                  rows="5"
                  className="w-full border border-gray-300 p-3"
                ></textarea>
                <button className="bg-secoundary hover:bg-[#c68947] text-primary py-3 px-6 font-semibold">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default ContactUs;
