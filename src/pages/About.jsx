import { Link } from "react-router";
import { Award, Shield, CheckCircle, Users } from "lucide-react";

const About = () => {
  return (
    <>
      <section className="relative h-[400px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1920)",
          }}
        >
          <div className="absolute inset-0 bg-black/60"></div>
        </div>
        <div className="relative z-10 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            About Us
          </h1>
          <p className="text-xl text-white/90">Excellence in Every Detail</p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-6">
                Building Excellence across UAE and GCC Countries
              </h2>
              <p className="text-lg mb-6">
                Aura FitOut Works is a leading fitout and interior solutions
                provider operating across the United Arab Emirates. With over 5
                years of industry experience, we have successfully completed
                multiple projects across retail, office, hospitality,
                residential, and industrial sectors.
              </p>
              <p className="text-lg mb-6">
                Our team of skilled professionals combines technical expertise
                with creative vision to deliver spaces that not only meet but
                exceed our clients' expectations. We pride ourselves on our
                attention to detail, commitment to quality, and ability to
                deliver projects on time and within budget.
              </p>
              <p className="text-lg">
                As a experienced contractor, we adhere to the
                highest safety standards and regulatory requirements, ensuring
                peace of mind for our clients throughout every project phase.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Office fitout"
                className="w-full h-64 object-cover rounded-lg"
              />
              <img
                src="https://images.pexels.com/photos/2343467/pexels-photo-2343467.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Interior design"
                className="w-full h-64 object-cover rounded-lg mt-8"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Our Mission
              </h3>
              <p className="text-gray-600">
                To deliver exceptional fitout and interior solutions that
                transform spaces into functional, aesthetically pleasing
                environments while maintaining the highest standards of quality,
                safety, and client satisfaction.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Our Vision
              </h3>
              <p className="text-gray-600">
                To be recognized as the most trusted and innovative fitout
                contractor in the UAE, setting industry benchmarks for quality,
                reliability, and sustainable construction practices.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Why Choose Us
            </h2>
            <p className="text-lg max-w-2xl mx-auto">
              Our commitment to excellence sets us apart
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Award,
                title: "Licensed & Certified",
                description:
                  "Fully licensed contractors with all necessary UAE certifications and approvals",
              },
              {
                icon: Shield,
                title: "Insured & Safe",
                description:
                  "Comprehensive insurance coverage and strict adherence to safety protocols",
              },
              {
                icon: CheckCircle,
                title: "Quality Guaranteed",
                description:
                  "Premium materials, expert craftsmanship, and comprehensive warranty coverage",
              },
              {
                icon: Users,
                title: "Experienced Team",
                description:
                  "Skilled professionals with extensive experience across all project types",
              },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-white text-orange-500 rounded-full mb-6">
                  <item.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-3">
                  {item.title}
                </h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Our Certifications
            </h2>
            <p className="text-lg max-w-2xl mx-auto">
              Fully compliant with UAE regulations and industry standards
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              "UAE Trade License",
              "Professional Liability Insurance",
              "Workers Compensation Coverage",
            ].map((cert, index) => (
              <div
                key={index}
                className="flex items-center space-x-3 bg-gray-800 p-4 rounded-lg"
              >
                <CheckCircle className="w-6 h-6 text-orange-500 flex-shrink-0" />
                <span className="text-white">{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-orange-600 py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Let's Build Something Amazing Together
          </h2>
          <p className="text-lg text-white/90 mb-8">
            Contact us today to discuss your project requirements
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center bg-white text-orange-600 px-8 py-4 rounded-lg font-semibold text-lg hover:text-orange-500 transition-colors"
          >
            Request a Consultation
          </Link>
        </div>
      </section>
    </>
  );
};

export default About;
