import menu1 from "../images/menu-1.jpg";
import menu2 from "../images/menu-2.jpg";
import menu3 from "../images/menu-3.jpg";

const TheMenu = () => {
  return (
    <section className="h-auto w-full bg-[#fffbf2]">
      <div>
        <div>
          <div className="relative top-150 left-1/2 transform -translate-1/2 p-4 z-20 w-full sm:w-fit">
            <div className="w-0.5 h-24 my-4 mx-auto bg-secoundary"></div>
            <p className="text-center sm:text-4xl md:text-3xl text-secoundary font-regular mb-1 tracking-widest">
              MENU & PRICING
            </p>
            <h2 className="text-center md:text-6xl sm:text-7xl text-5xl font-bold mb-3 text-primary">
              Competitive Pricing
            </h2>

            <div className="py-12 px-6 md:px-20 bg-[#fffaf2]">
              <div className="grid md:grid-cols-2 gap-10">
                {/* Hot Coffee & Cold Coffee*/}
                <h2 className="text-4xl font-semibold mb-5">Hot Coffee</h2>
                <h2 className="text-4xl font-semibold mb-5">Cold Coffee</h2>

                {/* Black Coffee 1*/}
                <div className="flex items-center gap-6">
                  <div className="relative w-30 h-30">
                    <div className="w-full h-full rounded-full overflow-hidden">
                      <img
                        src={menu1}
                        alt="menu1"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="absolute -top-2 right-2 bg-secoundary text-2xl font-regular px-2 py-0.5 rounded-full shadow">
                      $5
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-gray-800">
                      Black Coffee
                    </h3>
                    <p className="text-sm text-gray-600 leading-snug max-w-80 font-light">
                      Sit lorem ipsum et diam elitr est dolor sed duo guberg sea
                      et et lorem dolor
                    </p>
                  </div>
                </div>

                {/*Black Coffee 2*/}
                <div className="flex items-center gap-6">
                  <div className="relative w-30 h-30">
                    <div className="w-full h-full rounded-full overflow-hidden">
                      <img
                        src={menu1}
                        alt="menu1"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="absolute -top-2 right-2 bg-secoundary text-2xl font-regular px-2 py-0.5 rounded-full shadow">
                      $5
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-gray-800">
                      Black Coffee
                    </h3>
                    <p className="text-sm text-gray-600 leading-snug max-w-80 font-light">
                      Sit lorem ipsum et diam elitr est dolor sed duo guberg sea
                      et et lorem dolor
                    </p>
                  </div>
                </div>

                {/* Chocolete Coffee 1*/}
                <div className="flex items-center gap-6">
                  <div className="relative w-30 h-30">
                    <div className="w-full h-full rounded-full overflow-hidden">
                      <img
                        src={menu2}
                        alt="menu2"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="absolute -top-2 right-2 bg-secoundary text-2xl font-regular px-2 py-0.5 rounded-full shadow">
                      $5
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-gray-800">
                      Chocolete Coffee
                    </h3>
                    <p className="text-sm text-gray-600 leading-snug max-w-80 font-light">
                      Sit lorem ipsum et diam elitr est dolor sed duo guberg sea
                      et et lorem dolor
                    </p>
                  </div>
                </div>

                {/*Chocolete Coffee 2*/}
                <div className="flex items-center gap-6">
                  <div className="relative w-30 h-30">
                    <div className="w-full h-full rounded-full overflow-hidden">
                      <img
                        src={menu2}
                        alt="menu2"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="absolute -top-2 right-2 bg-secoundary text-2xl font-regular px-2 py-0.5 rounded-full shadow">
                      $5
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-gray-800">
                      Chocolete Coffee
                    </h3>
                    <p className="text-sm text-gray-600 leading-snug max-w-80 font-light">
                      Sit lorem ipsum et diam elitr est dolor sed duo guberg sea
                      et et lorem dolor
                    </p>
                  </div>
                </div>

                {/* Coffee With Milk 1*/}
                <div className="flex items-center gap-6">
                  <div className="relative w-30 h-30">
                    <div className="w-full h-full rounded-full overflow-hidden">
                      <img
                        src={menu3}
                        alt="menu3"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="absolute -top-2 right-2 bg-secoundary text-2xl font-regular px-2 py-0.5 rounded-full shadow">
                      $5
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-gray-800">
                      Coffee With Milk
                    </h3>
                    <p className="text-sm text-gray-600 leading-snug max-w-80 font-light">
                      Sit lorem ipsum et diam elitr est dolor sed duo guberg sea
                      et et lorem dolor
                    </p>
                  </div>
                </div>

                {/*Coffee With Milk 2*/}
                <div className="flex items-center gap-6">
                  <div className="relative w-30 h-30">
                    <div className="w-full h-full rounded-full overflow-hidden">
                      <img
                        src={menu3}
                        alt="menu3"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="absolute -top-2 right-2 bg-secoundary text-2xl font-regular px-2 py-0.5 rounded-full shadow">
                      $5
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-gray-800">
                      Coffee With Milk
                    </h3>
                    <p className="text-sm text-gray-600 leading-snug max-w-80 font-light">
                      Sit lorem ipsum et diam elitr est dolor sed duo guberg sea
                      et et lorem dolor
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default TheMenu;
