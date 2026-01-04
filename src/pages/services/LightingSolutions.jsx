import { Link } from "react-router";
import { ArrowRight } from "lucide-react";

const LightingSolutions = () => {
  const lightingSolutions = [
    {
      id: 1,
      slug: "architecture",
      title: "Architecture",
      short_description:
        "End-to-end fitout solutions for commercial and residential spaces across UAE",
      image_url:
        "https://res.cloudinary.com/dnbkvk78a/image/upload/v1767458931/Architecture-1_dflg0a.webp?auto=compress&cs=tinysrgb&w=800",
    },
    {
      id: 2,
      slug: "decorative",
      title: "Decorative",
      short_description:
        "Creative interior design solutions that blend aesthetics with functionality",
      image_url:
        "https://res.cloudinary.com/dnbkvk78a/image/upload/v1767458928/Decorative-1_jgvfrp.jpg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      id: 3,
      slug: "retail",
      title: "Retail",
      short_description:
        "Modern stretch ceiling systems for contemporary interiors",
      image_url:
        "https://res.cloudinary.com/dnbkvk78a/image/upload/v1767458923/Retail-1_r59jky.jpg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      id: 4,
      slug: "facade",
      title: "Facade",
      short_description:
        "Comprehensive lighting design and installation services",
      image_url:
        "https://res.cloudinary.com/dnbkvk78a/image/upload/v1767458926/Facade-1_vvgsms.jpg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      id: 5,
      slug: "industrial",
      title: "Industrial",
      short_description: "High-quality gypsum board partitions and ceilings",
      image_url:
        "https://res.cloudinary.com/dnbkvk78a/image/upload/v1767458924/Industrial-1_ymckkz.jpg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      id: 6,
      slug: "landscape",
      title: "Landscape",
      short_description:
        "Custom joinery and carpentry for fitted furniture and fixtures",
      image_url:
        "https://res.cloudinary.com/dnbkvk78a/image/upload/v1767458923/Landscape-1_zunnum.webp?auto=compress&cs=tinysrgb&w=800",
    },
  ];

  return (
    <>
      <section className="relative h-[400px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.pexels.com/photos/1571459/pexels-photo-1571459.jpeg?auto=compress&cs=tinysrgb&w=1920)",
          }}
        >
          <div className="absolute inset-0 bg-black/60"></div>
        </div>
        <div className="relative z-10 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Our Lighting Solutions
          </h1>
          <p className="text-xl text-white/90">
            Complete lighting design and installation services for commercial and residential spaces across UAE and GCC
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              What We Offer
            </h2>
            <p className="text-lg max-w-2xl mx-auto">
              From concept to completion, we provide end-to-end fitout and
              interior solutions tailored to your specific requirements
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {lightingSolutions.map((lightingService) => (
              <Link
                key={lightingService.id}
                to={`${lightingService.slug}`}
                className="group bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all"
              >
                <div className="aspect-video bg-gray-200 overflow-hidden">
                  <img
                    src={
                      lightingService.image_url ||
                      "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800"
                    }
                    alt={lightingService.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-orange-600 transition-colors">
                    {lightingService.title}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {lightingService.short_description}
                  </p>
                  <span className="text-orange-500 font-medium inline-flex items-center">
                    Learn More
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {lightingSolutions.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-600">
                No services available at the moment.
              </p>
            </div>
          )}
        </div>
      </section>

      <section className=" py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Need a Custom Solution?
          </h2>
          <p className="text-lg text-white/90 mb-8">
            We tailor our services to meet your specific project requirements
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-orange-500 transition-colors"
          >
            Request a Quote
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>
    </>
  );
};

export default LightingSolutions;
