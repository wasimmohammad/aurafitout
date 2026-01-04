import { Link } from "react-router";

const Home = () => {
  return (
    <>
      <section className="relative h-[600px] lg:h-[700px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              'url("https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1920")',
          }}
        >
          <div className="absolute inset-0 bg-black/60"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Complete Fitout & Interior Solutions in UAE
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-4 max-w-3xl mx-auto">
            Design, Build, Deliver
          </p>
          <p className="text-base md:text-lg text-white/80 mb-8 max-w-2xl mx-auto">
            Premium quality with guaranteed timelines. Licensed contractors
            delivering excellence across UAE.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              className="bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-orange-500 transition-colors inline-flex items-center justify-center"
              to="/contact"
              data-discover="true"
            >
              Get a Quote
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-arrow-right ml-2 w-5 h-5"
              >
                <path d="M5 12h14"></path>
                <path d="m12 5 7 7-7 7"></path>
              </svg>
            </Link>
          </div>
        </div>
      </section>
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="flex flex-col items-center justify-center p-6 bg-gray-50 rounded-lg hover:bg-orange-50 transition-colors">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-building2 w-8 h-8 text-orange-600 mb-2"
              >
                <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"></path>
                <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"></path>
                <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"></path>
                <path d="M10 6h4"></path>
                <path d="M10 10h4"></path>
                <path d="M10 14h4"></path>
                <path d="M10 18h4"></path>
              </svg>
              <span className="text-sm font-medium text-gray-900">
                Fitout Works
              </span>
            </div>
            <div className="flex flex-col items-center justify-center p-6 bg-gray-50 rounded-lg hover:bg-orange-50 transition-colors">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-lightbulb w-8 h-8 text-orange-600 mb-2"
              >
                <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"></path>
                <path d="M9 18h6"></path>
                <path d="M10 22h4"></path>
              </svg>
              <span className="text-sm font-medium text-gray-900">
                Lighting
              </span>
            </div>
            <div className="flex flex-col items-center justify-center p-6 bg-gray-50 rounded-lg hover:bg-orange-50 transition-colors">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="lucide lucide-tool-case-icon lucide-tool-case w-8 h-8 text-orange-600 mb-2"
              >
                <path d="M10 15h4" />
                <path d="m14.817 10.995-.971-1.45 1.034-1.232a2 2 0 0 0-2.025-3.238l-1.82.364L9.91 3.885a2 2 0 0 0-3.625.748L6.141 6.55l-1.725.426a2 2 0 0 0-.19 3.756l.657.27" />
                <path d="m18.822 10.995 2.26-5.38a1 1 0 0 0-.557-1.318L16.954 2.9a1 1 0 0 0-1.281.533l-.924 2.122" />
                <path d="M4 12.006A1 1 0 0 1 4.994 11H19a1 1 0 0 1 1 1v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />
              </svg>
              <span className="text-sm font-medium text-gray-900">
                Stretch Ceilings
              </span>
            </div>
            <div className="flex flex-col items-center justify-center p-6 bg-gray-50 rounded-lg hover:bg-orange-50 transition-colors">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="lucide lucide-pencil-ruler-icon lucide-pencil-ruler w-8 h-8 text-orange-600 mb-2"
              >
                <path d="M13 7 8.7 2.7a2.41 2.41 0 0 0-3.4 0L2.7 5.3a2.41 2.41 0 0 0 0 3.4L7 13" />
                <path d="m8 6 2-2" />
                <path d="m18 16 2-2" />
                <path d="m17 11 4.3 4.3c.94.94.94 2.46 0 3.4l-2.6 2.6c-.94.94-2.46.94-3.4 0L11 17" />
                <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
                <path d="m15 5 4 4" />
              </svg>
              <span className="text-sm font-medium text-gray-900">
                Interior Design Concepts
              </span>
            </div>
          </div>
        </div>
      </section>
      <section className="py-16 lg:py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Our Services
            </h2>
            <p className="text-lg max-w-2xl mx-auto">
              Comprehensive fitout and interior solutions tailored to your needs
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Link
              className="group bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all"
              to="/services/complete-fitout-works"
              data-discover="true"
            >
              <div className="aspect-video bg-gray-200 overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1200"
                  alt="Complete Fitout Works"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors">
                  Complete Fitout Works
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  End-to-end fitout solutions for commercial and residential
                  spaces across UAE
                </p>
                <span className="text-orange-600 font-medium inline-flex items-center">
                  Learn More
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-arrow-right ml-2 w-4 h-4"
                  >
                    <path d="M5 12h14"></path>
                    <path d="m12 5 7 7-7 7"></path>
                  </svg>
                </span>
              </div>
            </Link>
            <Link
              className="group bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all"
              to="/services/interior-design"
              data-discover="true"
            >
              <div className="aspect-video bg-gray-200 overflow-hidden">
                <img
                  src="https://res.cloudinary.com/dnbkvk78a/image/upload/v1767458958/interior-1_bhc83x.webp?auto=compress&cs=tinysrgb&w=1200"
                  alt="Interior Design & Concept"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors">
                  Interior Design & Concept
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  Creative interior design solutions that blend aesthetics with
                  functionality
                </p>
                <span className="text-orange-600 font-medium inline-flex items-center">
                  Learn More
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-arrow-right ml-2 w-4 h-4"
                  >
                    <path d="M5 12h14"></path>
                    <path d="m12 5 7 7-7 7"></path>
                  </svg>
                </span>
              </div>
            </Link>
            <Link
              className="group bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all"
              to="/services/stretch-ceilings"
              data-discover="true"
            >
              <div className="aspect-video bg-gray-200 overflow-hidden">
                <img
                  src="https://res.cloudinary.com/dnbkvk78a/image/upload/v1767458952/stretch-1_irjjeo.jpg?auto=compress&cs=tinysrgb&w=1200"
                  alt="Stretch Ceilings"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors">
                  Stretch Ceilings
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  Modern stretch ceiling systems for contemporary interiors
                </p>
                <span className="text-orange-600 font-medium inline-flex items-center">
                  Learn More
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-arrow-right ml-2 w-4 h-4"
                  >
                    <path d="M5 12h14"></path>
                    <path d="m12 5 7 7-7 7"></path>
                  </svg>
                </span>
              </div>
            </Link>
            <Link
              className="group bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all"
              to="/services/lighting-solutions"
              data-discover="true"
            >
              <div className="aspect-video bg-gray-200 overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg?auto=compress&cs=tinysrgb&w=1200"
                  alt="Lighting Solutions"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors">
                  Lighting Solutions
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  Comprehensive lighting design and installation services
                </p>
                <span className="text-orange-600 font-medium inline-flex items-center">
                  Learn More
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-arrow-right ml-2 w-4 h-4"
                  >
                    <path d="M5 12h14"></path>
                    <path d="m12 5 7 7-7 7"></path>
                  </svg>
                </span>
              </div>
            </Link>
            <Link
              className="group bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all"
              to="/services/hvac"
              data-discover="true"
            >
              <div className="aspect-video bg-gray-200 overflow-hidden">
                <img
                  src="https://res.cloudinary.com/dnbkvk78a/image/upload/v1767458936/hvac-1_jedk0l.jpg?auto=compress&cs=tinysrgb&w=1200"
                  alt="HVAC"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors">
                  HVAC
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  HVAC systems for optimal climate and air quality control
                </p>
                <span className="text-orange-600 font-medium inline-flex items-center">
                  Learn More
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-arrow-right ml-2 w-4 h-4"
                  >
                    <path d="M5 12h14"></path>
                    <path d="m12 5 7 7-7 7"></path>
                  </svg>
                </span>
              </div>
            </Link>
            <Link
              className="group bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all"
              to="/services/electrical-works"
              data-discover="true"
            >
              <div className="aspect-video bg-gray-200 overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/8488020/pexels-photo-8488020.jpeg?auto=compress&cs=tinysrgb&w=1200"
                  alt="Electrical Works"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors">
                  Electrical Works
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  Custom joinery and carpentry for fitted furniture and fixtures
                </p>
                <span className="text-orange-600 font-medium inline-flex items-center">
                  Learn More
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-arrow-right ml-2 w-4 h-4"
                  >
                    <path d="M5 12h14"></path>
                    <path d="m12 5 7 7-7 7"></path>
                  </svg>
                </span>
              </div>
            </Link>
          </div>
          <div className="text-center mt-12">
            <Link
              className="inline-flex items-center font-semibold hover:text-orange-600 transition-colors"
              to="/services"
              data-discover="true"
            >
              View All Services
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-arrow-right ml-2 w-5 h-5"
              >
                <path d="M5 12h14"></path>
                <path d="m12 5 7 7-7 7"></path>
              </svg>
            </Link>
          </div>
        </div>
      </section>
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">How We Work</h2>
            <p className="text-lg max-w-2xl mx-auto">
              Simple, transparent process from concept to completion
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-600 text-white text-2xl font-bold rounded-full mb-6">
                01
              </div>
              <h3 className="text-2xl font-bold mb-4">Design</h3>
              <p>
                Our expert designers create detailed plans tailored to your
                vision and requirements.
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-600 text-white text-2xl font-bold rounded-full mb-6">
                02
              </div>
              <h3 className="text-2xl font-bold mb-4">Build</h3>
              <p>
                Skilled craftsmen execute the project with precision, quality
                materials, and attention to detail.
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-600 text-white text-2xl font-bold rounded-full mb-6">
                03
              </div>
              <h3 className="text-2xl font-bold mb-4">Handover</h3>
              <p>
                Final inspection, quality checks, and seamless handover with
                warranty and aftercare support.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Ready to Transform Your Space?
          </h2>
          <p className="text-lg mb-8">
            Get in touch with us today for a free consultation and quote
          </p>
          <Link
            className="inline-flex items-center bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-orange-500 transition-colors"
            to="/contact"
            data-discover="true"
          >
            Request a Consultation
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-arrow-right ml-2 w-5 h-5"
            >
              <path d="M5 12h14"></path>
              <path d="m12 5 7 7-7 7"></path>
            </svg>
          </Link>
        </div>
      </section>
    </>
  );
};

export default Home;
