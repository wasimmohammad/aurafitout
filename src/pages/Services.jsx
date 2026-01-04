import { Link } from "react-router";
import { ArrowRight } from "lucide-react";

const Services = () => {
  const services = [
    {
      id: 1,
      slug: "complete-fitout-works",
      title: "Complete Fitout Works",
      short_description:
        "End-to-end fitout solutions for commercial and residential spaces across UAE",
      image_url:
        "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      id: 2,
      slug: "interior-design",
      title: "Interior Design & Concept",
      short_description:
        "Creative interior design solutions that blend aesthetics with functionality",
      image_url:
        "https://res.cloudinary.com/dnbkvk78a/image/upload/v1767458958/interior-1_bhc83x.webp?auto=compress&cs=tinysrgb&w=800",
    },
    {
      id: 3,
      slug: "stretch-ceilings",
      title: "Stretch Ceilings",
      short_description:
        "Modern stretch ceiling systems for contemporary interiors",
      image_url:
        "https://res.cloudinary.com/dnbkvk78a/image/upload/v1767458952/stretch-1_irjjeo.jpg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      id: 4,
      slug: "lighting-solutions",
      title: "Lighting Solutions",
      short_description:
        "Comprehensive lighting design and installation services",
      image_url:
        "https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      id: 5,
      slug: "gypsum-works",
      title: "Gypsum Works",
      short_description: "High-quality gypsum board partitions and ceilings",
      image_url:
        "https://res.cloudinary.com/dnbkvk78a/image/upload/v1767458939/gypsum-1_oh2ees.jpg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      id: 6,
      slug: "joinery-works",
      title: "Joinery Works",
      short_description:
        "Custom joinery and carpentry for fitted furniture and fixtures",
      image_url:
        "https://res.cloudinary.com/dnbkvk78a/image/upload/v1767458935/Joinery-1_qd7fse.webp?auto=compress&cs=tinysrgb&w=800",
    },
    {
      id: 7,
      slug: "painting-wall-finish",
      title: "Painting & Wall Finish",
      short_description:
        "Professional painting and wall finishing solutions for flawless interior and exterior surfaces",
      image_url:
        "https://res.cloudinary.com/dnbkvk78a/image/upload/v1767458931/Paint-1_bjrnab.jpg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      id: 8,
      slug: "flooring",
      title: "Flooring",
      short_description:
        "Durable and aesthetic flooring solutions for high-performance commercial and residential spaces",
      image_url:
        "https://res.cloudinary.com/dnbkvk78a/image/upload/v1767458945/Flooring-1_u95eol.jpg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      id: 9,
      slug: "electrical-works",
      title: "Electrical Works",
      short_description:
        "Safe, reliable, and authority-compliant electrical installations for modern commercial and residential spaces",
      image_url:
        "https://images.pexels.com/photos/8488020/pexels-photo-8488020.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      id: 10,
      slug: "hvac",
      title: "HVAC",
      short_description:
        "Efficient and climate-optimized HVAC solutions for comfortable and energy-efficient indoor environments",
      image_url:
        "https://res.cloudinary.com/dnbkvk78a/image/upload/v1767458936/hvac-1_jedk0l.jpg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      id: 11,
      slug: "glass-aluminium-steel-works",
      title: "Glass, Aluminium and Steel Works",
      short_description:
        "Custom-engineered glass, aluminium, and steel solutions for functional and architectural applications",
      image_url:
        "https://res.cloudinary.com/dnbkvk78a/image/upload/v1767458943/glass-1_ol9uyh.jpg?auto=compress&cs=tinysrgb&w=800",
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
            Our Services
          </h1>
          <p className="text-xl text-white/90">
            Comprehensive Fitout & Interior Solutions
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
            {services.map((service) => (
              <Link
                key={service.id}
                to={`/services/${service.slug}`}
                className="group bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all"
              >
                <div className="aspect-video bg-gray-200 overflow-hidden">
                  <img
                    src={
                      service.image_url ||
                      "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800"
                    }
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-orange-600 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {service.short_description}
                  </p>
                  <span className="text-orange-500 font-medium inline-flex items-center">
                    Learn More
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {services.length === 0 && (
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

export default Services;
