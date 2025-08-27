import { useEffect, useState, useRef } from "react";
import {
  ChevronDown,
  CheckCircle,
  Clock,
  DollarSign,
  Zap,
  Building,
  Snowflake,
  Paintbrush,
  Wrench,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Menu,
  X,
} from "lucide-react";

export default function Index() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    // Intersection Observer for scroll animations
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-in");
            entry.target.classList.remove("animate-out");
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      },
    );

    // Intersection Observer for active section tracking
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id || "home");
          }
        });
      },
      {
        threshold: 0.3,
        rootMargin: "-80px 0px -80px 0px",
      },
    );

    // Observe all animatable elements
    const animatedElements = document.querySelectorAll(".animate-on-scroll");
    animatedElements.forEach((el) => {
      if (observerRef.current) {
        observerRef.current.observe(el);
      }
    });

    // Observe all sections for active navigation
    const sections = document.querySelectorAll("section[id]");
    sections.forEach((section) => {
      sectionObserver.observe(section);
    });

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
      sectionObserver.disconnect();
    };
  }, []);

  const handleFormChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for your message! We will get back to you soon.");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const navHeight = 96; // Account for fixed navbar height (h-24 = 96px)
      const elementPosition = element.offsetTop - navHeight;
      window.scrollTo({
        top: elementPosition,
        behavior: "smooth",
      });
    }
    setIsMenuOpen(false); // Close mobile menu when navigating
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const navigationItems = [
    { name: "Home", id: "hero" },
    { name: "About", id: "about" },
    { name: "Why Choose Us", id: "why-choose-us" },
    { name: "Services", id: "services" },
    { name: "Testimonials", id: "testimonials" },
    { name: "Contact", id: "contact" },
  ];

  const services = [
    {
      title: "Electromechanical Services",
      desc: "Expert installation and maintenance of electromechanical systems with a focus on efficiency, safety, and reliability.",
      img: "electro-mechanical.jpg",
      icon: <Zap className="w-8 h-8 text-jns-primary" />,
    },
    {
      title: "Interior Solutions",
      desc: "Custom-designed false ceilings and partitions to enhance both functionality and aesthetics of indoor spaces.",
      img: "interior.jpg",
      icon: <Building className="w-8 h-8 text-jns-primary" />,
    },
    {
      title: "HVAC Services",
      desc: "Energy-efficient installation and servicing of air conditioning,ventilation, and filtration systems for optimal indoor comfort.",
      img: "hvac.jpg",
      icon: <Snowflake className="w-8 h-8 text-jns-primary" />,
    },
    {
      title: "Painting & Tiling",
      desc: "High-quality finishes that are both durable and visually appealing — ideal for homes and commercial projects.",
      img: "painting-n-tiling.jpg",
      icon: <Paintbrush className="w-8 h-8 text-jns-primary" />,
    },
    {
      title: "Electrical & Plumbing",
      desc: "Safe, efficient electrical installations and dependable plumbing services tailored to residential and commercial needs.",
      img: "electrical-and-plumbing.jpg",
      icon: <Wrench className="w-8 h-8 text-jns-primary" />,
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}

      <nav className="fixed top-0 left-0 right-0 bg-jns-primary backdrop-blur-sm border-b border-gray-200 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-24">
            {/* Logo */}
            <div className="flex-shrink-0">
              <button
                onClick={() => scrollToSection("hero")}
                className="flex items-center space-x-3 hover:opacity-80 transition-opacity"
              >
                <div className="w-20 h-16 sm:w-24 sm:h-20 md:w-28 md:h-22">
                  <img
                    src="/images/jns-logo.png"
                    alt="JNS Technical Services Logo"
                    className="w-full h-full object-contain filter drop-shadow-sm"
                  />
                </div>
              </button>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                {navigationItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`px-3 py-2 text-sm font-medium transition-colors hover:text-white/60 ${
                      activeSection === item.id
                        ? "text-white/60 border-b-2 border-white/60"
                        : "text-white/95 hover:text-white/60"
                    }`}
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={toggleMenu}
                className="inline-flex items-center justify-center p-2 rounded-md text-white/95 hover:text-blue-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
                aria-expanded="false"
              >
                <span className="sr-only">Open main menu</span>
                {isMenuOpen ? (
                  <X className="block h-6 w-6" aria-hidden="true" />
                ) : (
                  <Menu className="block h-6 w-6" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        <div className={`md:hidden ${isMenuOpen ? "block" : "hidden"}`}>
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t border-gray-200">
            {navigationItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`block px-3 py-2 text-base font-medium w-full text-left transition-colors hover:text-blue-600 hover:bg-gray-50 rounded-md ${
                  activeSection === item.id
                    ? "text-blue-600 bg-blue-50"
                    : "text-jns-primary"
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="hero"
        className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-white to-gray-50 px-4 py-12 pt-36"
      >
        <div className="text-center max-w-4xl mx-auto w-full animate-fadeIn">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-jns-primary mb-6 leading-tight px-4 animate-on-scroll">
            Your Trusted Partner in <br className="hidden sm:block" />
            <span className="text-blue-600">Technical Services</span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto px-4 leading-relaxed animate-on-scroll">
            Expert technical solutions for all your facility management needs.
            Professional, reliable, and efficient service you can count on.
          </p>

          <button
            onClick={() => scrollToSection("services")}
            className="group bg-jns-primary text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg text-base sm:text-lg font-semibold hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl animate-on-scroll"
          >
            Explore Our Services
            <ChevronDown className="inline ml-2 w-5 h-5 group-hover:translate-y-1 transition-transform" />
          </button>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-6 h-6 text-jns-primary" />
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="py-16 sm:py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 sm:mb-16 animate-on-scroll">
            <h2 className="text-3xl sm:text-4xl font-bold text-jns-primary mb-6 px-4">
              Who We Are
            </h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto mb-8"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 sm:gap-12 items-center">
            <div className="animate-on-scroll">
              <div className="bg-gradient-to-br from-jns-primary to-blue-700 rounded-2xl p-6 sm:p-8 text-white">
                <h3 className="text-xl sm:text-2xl font-semibold mb-4">
                  Our Mission
                </h3>
                <p className="text-blue-100 leading-relaxed">
                  To provide reliable, efficient services while building lasting
                  trust with every client we serve.
                </p>
              </div>
            </div>

            <div className="animate-on-scroll">
              <h3 className="text-xl sm:text-2xl font-semibold text-jns-primary mb-6">
                About JNS Technical Services
              </h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                JNS Technical Services is an up-and-coming company driven by
                expertise, innovation, and a strong commitment to excellence.
                Backed by a skilled team with years of industry experience, we
                specialize in delivering high-quality facility management and
                technical solutions.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Our expertise includes electromechanical installations, HVAC
                systems, plumbing, and carpentry. We pride ourselves on
                providing reliable, efficient services while building lasting
                trust with every client we serve.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section id="why-choose-us" className="py-16 sm:py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 sm:mb-16 animate-on-scroll">
            <h2 className="text-3xl sm:text-4xl font-bold text-jns-primary mb-6 px-4">
              Why Choose Us
            </h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto mb-8"></div>
            <p className="text-gray-600 max-w-2xl mx-auto px-4">
              Discover what sets us apart and makes us the preferred choice for
              technical services.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center group animate-on-scroll">
              <div className="bg-blue-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-100 transition-colors">
                <CheckCircle className="w-10 h-10 text-jns-primary" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-jns-primary mb-4">
                Expertise You Can Trust
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Our skilled professionals bring years of industry experience,
                ensuring high-quality and reliable technical solutions.
              </p>
            </div>

            <div className="text-center group animate-on-scroll">
              <div className="bg-blue-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-100 transition-colors">
                <Clock className="w-10 h-10 text-jns-primary" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-jns-primary mb-4">
                Timely & Efficient Service
              </h3>
              <p className="text-gray-600 leading-relaxed">
                We prioritize on-time project completion without compromising on
                quality, keeping your operations running smoothly.
              </p>
            </div>

            <div className="text-center group animate-on-scroll sm:col-span-2 lg:col-span-1">
              <div className="bg-blue-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-100 transition-colors">
                <DollarSign className="w-10 h-10 text-jns-primary" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-jns-primary mb-4">
                Competitive Pricing
              </h3>
              <p className="text-gray-600 leading-relaxed">
                We offer cost-effective solutions without cutting corners,
                providing the best value for your investment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 sm:py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 sm:mb-16 animate-on-scroll">
            <h2 className="text-3xl sm:text-4xl font-bold text-jns-primary mb-6 px-4">
              Our Services
            </h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto mb-8"></div>
            <p className="text-gray-600 max-w-2xl mx-auto px-4">
              Comprehensive technical solutions tailored to meet your specific
              needs and requirements.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {services.map((service) => (
              <div
                key={service.title}
                className="relative overflow-hidden bg-white rounded-xl p-6 sm:p-8 shadow-lg hover:shadow-xl transition-all duration-300 group animate-on-scroll"
              >
                {/* Blurred overlay for readability */}
                <div className="absolute inset-0 z-0 bg-white/40 backdrop-blur-sm transition-all duration-300 group-hover:bg-transparent group-hover:backdrop-blur-0"></div>

                {/* Background image with zoom & fade on hover */}
                <img
                  src={`/images/${service.img}`}
                  alt={service.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-0 transition-all duration-300 scale-100 group-hover:scale-105 z-0"
                  loading="lazy"
                />

                {/* Card content */}
                <div className="relative z-10">
                  <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:bg-blue-100 transition-colors">
                    {service.icon}
                    {/* <Zap className="w-8 h-8 text-jns-primary" /> */}
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold text-jns-primary mb-4">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {service.desc}
                  </p>
                </div>
              </div>
            ))}

            {/* --------- OLDDDDD ------------------------- */}
            {/* <div className="bg-white rounded-xl p-6 sm:p-8 shadow-lg hover:shadow-xl transition-all duration-300 group animate-on-scroll">
              <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:bg-blue-100 transition-colors">
                <Building className="w-8 h-8 text-jns-primary" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-jns-primary mb-4">
                Interior Solutions
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Custom-designed false ceilings and partitions to enhance both
                functionality and aesthetics of indoor spaces.
              </p>
            </div> */}

            {/* <div className="bg-white rounded-xl p-6 sm:p-8 shadow-lg hover:shadow-xl transition-all duration-300 group animate-on-scroll">
              <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:bg-blue-100 transition-colors">
                <Snowflake className="w-8 h-8 text-jns-primary" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-jns-primary mb-4">
                HVAC Services
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Energy-efficient installation and servicing of air conditioning,
                ventilation, and filtration systems for optimal indoor comfort.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 sm:p-8 shadow-lg hover:shadow-xl transition-all duration-300 group animate-on-scroll">
              <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:bg-blue-100 transition-colors">
                <Paintbrush className="w-8 h-8 text-jns-primary" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-jns-primary mb-4">
                Painting & Tiling
              </h3>
              <p className="text-gray-600 leading-relaxed">
                High-quality finishes that are both durable and visually
                appealing — ideal for homes and commercial projects.
              </p>
            </div> */}

            {/* <div className="bg-white rounded-xl p-6 sm:p-8 shadow-lg hover:shadow-xl transition-all duration-300 group animate-on-scroll sm:col-span-2 lg:col-span-1">
              <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:bg-blue-100 transition-colors">
                <Wrench className="w-8 h-8 text-jns-primary" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-jns-primary mb-4">
                Electrical & Plumbing
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Safe, efficient electrical installations and dependable plumbing
                services tailored to residential and commercial needs.
              </p>
            </div> */}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-16 sm:py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 sm:mb-16 animate-on-scroll">
            <h2 className="text-3xl sm:text-4xl font-bold text-jns-primary mb-6 px-4">
              What Our Clients Say
            </h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto mb-8"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
            <div className="bg-gray-50 rounded-xl p-6 sm:p-8 animate-on-scroll">
              {/* <div className="text-4xl text-blue-600 mb-4">"</div> */}
              <p className="text-gray-600 mb-6 leading-relaxed">
                JNS Technical Services delivered exactly what we needed —
                professional, on time, and within budget!
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-jns-primary rounded-full flex items-center justify-center text-white font-semibold">
                  CL
                </div>
                <div className="ml-4">
                  <p className="font-semibold text-jns-primary">Client Name</p>
                  <p className="text-gray-500 text-sm">Business Owner</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-6 sm:p-8 animate-on-scroll">
              {/* <div className="text-4xl text-blue-600 mb-4">"</div> */}
              <p className="text-gray-600 mb-6 leading-relaxed">
                Their attention to detail and dedication to safety really stood
                out. Highly recommend!
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-jns-primary rounded-full flex items-center justify-center text-white font-semibold">
                  AC
                </div>
                <div className="ml-4">
                  <p className="font-semibold text-jns-primary">
                    Another Client
                  </p>
                  <p className="text-gray-500 text-sm">Project Manager</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Us Section */}
      <section
        id="contact"
        className="py-16 sm:py-20 px-4 bg-jns-primary text-white"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 sm:mb-16 animate-on-scroll">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 px-4">
              Contact Us
            </h2>
            <div className="w-24 h-1 bg-blue-400 mx-auto mb-8"></div>
            <p className="text-blue-100 max-w-2xl mx-auto px-4">
              Get in touch with us for a free consultation and let us help you
              with your technical service needs.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 sm:gap-12">
            <div className="animate-on-scroll">
              <h3 className="text-xl sm:text-2xl font-semibold mb-8">
                Get In Touch
              </h3>

              <div className="space-y-6">
                <a
                  href="mailto:sales@jnstechnical.com"
                  className="flex items-center cursor-pointer"
                >
                  <div className="bg-blue-600 w-12 h-12 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-semibold">Email</p>
                    <p className="text-blue-100 break-all">
                      sales@jnstechnical.com
                    </p>
                  </div>
                </a>

                <a
                  href="tel:+971-557970954"
                  target="_blank"
                  className="flex items-center cursor-pointer"
                >
                  <div className="bg-blue-600 w-12 h-12 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-semibold">Phone</p>
                    <p className="text-blue-100">+971-557970954</p>
                  </div>
                </a>

                <a
                  href="https://wa.me/+971-557970954"
                  target="_blank"
                  className="flex items-center cursor-pointer"
                >
                  <div className="bg-blue-600 w-12 h-12 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <img src="/images/whatsapp.png" alt="WhatsApp" />
                  </div>
                  <div>
                    <p className="font-semibold">WhatsApp</p>
                    <p className="text-blue-100">+971-557970954</p>
                  </div>
                </a>

                <div className="flex items-center">
                  <div className="bg-blue-600 w-12 h-12 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-semibold">Location</p>
                    <p className="text-blue-100">UAE</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="animate-on-scroll">
              <form
                name="contact-form"
                method="POST"
                data-netlify="true"
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                <div>
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleFormChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                </div>

                <div>
                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={handleFormChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                </div>

                <div>
                  <input
                    type="text"
                    name="subject"
                    placeholder="Subject"
                    value={formData.subject}
                    onChange={handleFormChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                </div>

                <div>
                  <textarea
                    name="message"
                    rows={4}
                    placeholder="Your Message"
                    value={formData.message}
                    onChange={handleFormChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-300"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
            <div className="sm:col-span-2 lg:col-span-1">
              <div className="flex items-center mb-4">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center mr-3">
                  <Wrench className="text-white w-4 h-4" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold">
                  JNS Technical Services
                </h3>
              </div>
              <p className="text-gray-400 leading-relaxed">
                Your trusted partner in technical services, delivering
                excellence and reliability in every project.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-gray-400 text-sm sm:text-base">
                <li>Electromechanical Services</li>
                <li>Interior Solutions</li>
                <li>HVAC Services</li>
                <li>Painting & Tiling</li>
                <li>Electrical & Plumbing</li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
              <div className="flex flex-wrap gap-3">
                <a
                  href="#"
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors"
                >
                  <Twitter className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center">
            <p className="text-gray-400 text-sm sm:text-base">
              © 2025 JNS Technical Services. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
