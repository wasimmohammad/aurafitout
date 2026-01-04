import { Link } from "react-router";
import { CheckCircle, Download, ArrowRight } from "lucide-react";

const Industrial = () => {
  const service = {
    title: "Industrial",
    short_description:
      "Robust and compliant fit-out solutions for industrial and operational facilities across UAE",
    full_description:
      "Our Industrial Fit-Out service provides specialized interior and infrastructure solutions for warehouses, factories, workshops, and industrial facilities across the UAE. Designed for durability, safety, and operational efficiency, our fit-out works comply with industrial regulations, authority requirements, and project-specific standards. From heavy-duty finishes to MEP coordination, we deliver reliable environments that support continuous industrial operations.",
    image_url:
      "https://res.cloudinary.com/dnbkvk78a/image/upload/v1767458924/Industrial-1_ymckkz.jpg?auto=compress&cs=tinysrgb&w=1920",
    benefits: [
      "Industrial-grade materials and execution",
      "Compliance with UAE industrial and safety standards",
      "Optimized layouts for workflow and efficiency",
      "Durable finishes for heavy-duty usage",
      "Professional project management and coordination",
      "Warranty and post-completion support",
    ],
    scope: [
      "Industrial space planning and layout coordination",
      "Electrical and power distribution systems",
      "HVAC and ventilation for industrial environments",
      "Fire and life safety systems coordination",
      "Flooring, epoxy, and protective coatings",
      "Partitions, offices, and mezzanine structures",
      "Final inspection and operational handover",
    ],
    materials_used: [
      "Industrial-grade epoxy and heavy-duty flooring",
      "High-capacity electrical and power systems",
      "Ventilation and exhaust systems",
      "Fire-rated partitions and safety systems",
      "Durable wall and ceiling materials",
    ],
    gallery_images: [
      "https://res.cloudinary.com/dnbkvk78a/image/upload/v1767458924/Industrial-2_njogmo.jpg?auto=compress&cs=tinysrgb&w=800",
      "https://res.cloudinary.com/dnbkvk78a/image/upload/v1767458924/Industrial-3_epjrun.avif?auto=compress&cs=tinysrgb&w=800",
    ],
    brochure_url: undefined,
  };

  return (
    <>
      <section className="relative h-[400px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${
              service.image_url ||
              "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1920"
            })`,
          }}
        >
          <div className="absolute inset-0 bg-black/60"></div>
        </div>
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            {service.title}
          </h1>
          <p className="text-xl text-white/90">{service.short_description}</p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold mb-6">Overview</h2>
              <div className="prose prose-lg max-w-none mb-12">
                {service.full_description}
              </div>

              {service.benefits && service.benefits.length > 0 && (
                <div className="mb-12">
                  <h3 className="text-2xl font-bold mb-6">Key Benefits</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {service.benefits.map((benefit, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <CheckCircle className="w-6 h-6 text-orange-600 flex-shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {service.scope && service.scope.length > 0 && (
                <div className="mb-12">
                  <h3 className="text-2xl font-bold mb-6">Typical Scope</h3>
                  <ul className="space-y-3">
                    {service.scope.map((item, index) => (
                      <li key={index} className="flex items-start space-x-3">
                        <span className="text-orange-600 font-bold">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {service.materials_used && service.materials_used.length > 0 && (
                <div className="mb-12">
                  <h3 className="text-2xl font-bold mb-6">
                    Materials & Specifications
                  </h3>
                  <div className="bg-gray-50 rounded-lg p-6">
                    <ul className="space-y-2">
                      {service.materials_used.map((material, index) => (
                        <li key={index} className="text-gray-700">
                          {material}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {service.gallery_images && service.gallery_images.length > 0 && (
                <div>
                  <h3 className="text-2xl font-bold mb-6">Gallery</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {service.gallery_images.map((image, index) => (
                      <img
                        key={index}
                        src={image}
                        alt={`${service.title} ${index + 1}`}
                        className="w-full h-64 object-cover rounded-lg"
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="lg:col-span-1">
              <div className="bg-gray-50 rounded-lg p-8 sticky top-24">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Get Started
                </h3>
                <p className="text-gray-600 mb-6">
                  Interested in this service? Request a free consultation and
                  quote today.
                </p>
                <Link
                  to="/contact"
                  className="block w-full bg-orange-600 text-white text-center px-6 py-3 rounded-lg font-semibold hover:bg-orange-500 transition-colors mb-4"
                >
                  Request a Quote
                </Link>
                <div className="mt-8 pt-8 border-t border-gray-200">
                  <h4 className="font-bold text-gray-900 mb-4">Need Help?</h4>
                  <p className="text-sm text-gray-600 mb-4">
                    Contact our team for expert advice and project consultation.
                  </p>
                  <a
                    href="tel:+971547935732"
                    className="block text-orange-600 font-semibold hover:text-orange-500"
                  >
                    +971 54 793 5732
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Explore Our Other Services
          </h2>
          <Link
            to="/services"
            className="inline-flex items-center text-orange-600 font-semibold hover:text-orange-500 transition-colors"
          >
            View All Services
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>
    </>
  );
};

export default Industrial;
