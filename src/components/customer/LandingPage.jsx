import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faBars, faTimes, faPhone, faEnvelope, faClock, faSeedling,
  faHandHoldingWater, faSun, faTractor, faWheatAwn, faCarrot,
  faAppleWhole, faQuoteLeft, faMapMarkerAlt
} from '@fortawesome/free-solid-svg-icons';
import {
  faFacebookF, faTwitter, faLinkedinIn, faInstagram
} from '@fortawesome/free-brands-svg-icons';

// Komponen Header
const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      {/* Top Bar */}
      <div className="bg-dark text-white py-2 text-sm">
        <div className="container mx-auto px-4 flex justify-between items-center flex-wrap">
          <div className="flex space-x-4">
            <span><FontAwesomeIcon icon={faPhone} /> +123 456 7890</span>
            <span><FontAwesomeIcon icon={faEnvelope} /> info@example.com</span>
          </div>
          <div className="flex space-x-4">
            <span><FontAwesomeIcon icon={faClock} /> Mon - Sat: 8.00 - 17.00</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="text-3xl font-bold text-primary">
            Farm<span className="text-secondary">ix</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-7 font-medium">
            <a href="#home" className="hover:text-primary transition">Home</a>
            <a href="#about" className="hover:text-primary transition">About</a>
            <a href="#services" className="hover:text-primary transition">Services</a>
            <a href="#team" className="hover:text-primary transition">Team</a>
            <a href="#blog" className="hover:text-primary transition">Blog</a>
            <a href="#contact" className="hover:text-primary transition">Contact</a>
          </nav>

          <button className="hidden md:block bg-primary text-white px-6 py-2 rounded-full hover:bg-green-600 transition">
            Get A Quote
          </button>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-2xl"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <FontAwesomeIcon icon={isMenuOpen ? faTimes : faBars} />
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden bg-white border-t">
            <a href="#home" className="block px-4 py-2 hover:bg-gray-100">Home</a>
            <a href="#about" className="block px-4 py-2 hover:bg-gray-100">About</a>
            <a href="#services" className="block px-4 py-2 hover:bg-gray-100">Services</a>
            <a href="#team" className="block px-4 py-2 hover:bg-gray-100">Team</a>
            <a href="#blog" className="block px-4 py-2 hover:bg-gray-100">Blog</a>
            <a href="#contact" className="block px-4 py-2 hover:bg-gray-100">Contact</a>
          </nav>
        )}
      </header>
    </>
  );
};

// Komponen Hero
const Hero = () => {
  return (
    <section id="home" className="relative bg-cover bg-center" style={{ backgroundImage: "url('https://placehold.co/1920x1080/E8F5E9/7CB342?text=Hero+Image')" }}>
      <div className="absolute inset-0 bg-black opacity-50"></div>
      <div className="relative container mx-auto px-4 py-32 text-center text-white">
        <h1 className="text-5xl md:text-6xl font-bold mb-4">
          We Provide Best Agriculture Service
        </h1>
        <p className="text-xl mb-8 max-w-2xl mx-auto">
          We are a leading company in the agriculture service, providing the best quality service for farmers.
        </p>
        <div className="space-x-4">
          <button className="bg-primary hover:bg-green-600 text-white font-bold py-3 px-8 rounded-full transition">
            Our Services
          </button>
          <button className="bg-secondary hover:bg-yellow-500 text-white font-bold py-3 px-8 rounded-full transition">
            Contact Us
          </button>
        </div>
      </div>
    </section>
  );
};

// Komponen About
const About = () => {
  const features = [
    { icon: faSeedling, title: '100% Organic', desc: 'We provide 100% organic and healthy products for our customers.' },
    { icon: faHandHoldingWater, title: 'Quality Standards', desc: 'All our products meet the highest quality standards.' },
    { icon: faSun, title: 'Natural Products', desc: 'We use only natural ingredients in our products.' },
  ];

  return (
    <section id="about" className="py-20 bg-light">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <img src="https://placehold.co/600x400" alt="About Us" className="rounded-lg shadow-xl" />
          </div>
          <div className="md:w-1/2">
            <h6 className="text-primary font-bold text-lg mb-2">ABOUT US</h6>
            <h2 className="text-4xl font-bold mb-4">We Are The Best Agriculture Service</h2>
            <p className="text-gray-600 mb-8">
              Tempor erat elitr rebum at clita. Diam dolor diam ipsum sit. Aliqu diam amet diam et eos. Clita erat ipsum et lorem et sit, sed stet lorem sit clita duo justo magna dolore erat amet
            </p>
            <div className="space-y-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="bg-primary text-white p-3 rounded-full">
                    <FontAwesomeIcon icon={feature.icon} className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-xl">{feature.title}</h4>
                    <p className="text-gray-600">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Komponen Services
const Services = () => {
  const services = [
    { icon: faTractor, title: 'Agriculture Products', desc: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.' },
    { icon: faWheatAwn, title: 'Harvesting', desc: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.' },
    { icon: faCarrot, title: 'Vegetables', desc: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.' },
    { icon: faAppleWhole, title: 'Fresh Fruits', desc: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.' },
  ];

  return (
    <section id="services" className="py-20">
      <div className="container mx-auto px-4 text-center">
        <h6 className="text-primary font-bold text-lg mb-2">OUR SERVICES</h6>
        <h2 className="text-4xl font-bold mb-12">Our Best Services For You</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white p-8 rounded-lg shadow-lg hover:shadow-2xl transition-shadow duration-300">
              <div className="bg-secondary text-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <FontAwesomeIcon icon={service.icon} className="w-10 h-10" />
              </div>
              <h4 className="text-2xl font-bold mb-2">{service.title}</h4>
              <p className="text-gray-600">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Komponen WhyChooseUs
const WhyChooseUs = () => {
  const reasons = [
    { img: 'https://placehold.co/600x400', title: 'Modern Farming Technology', desc: 'Dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.' },
    { img: 'https://placehold.co/600x400', title: 'Quality Products', desc: 'Dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.' },
    { img: 'https://placehold.co/600x400', title: 'Experienced Farmers', desc: 'Dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.' },
  ];

  return (
    <section className="py-20 bg-light">
      <div className="container mx-auto px-4 text-center">
        <h6 className="text-primary font-bold text-lg mb-2">WHY CHOOSE US</h6>
        <h2 className="text-4xl font-bold mb-12">Why Choose Us For Your Need</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <div key={index} className="bg-white rounded-lg overflow-hidden shadow-lg">
              <img src={reason.img} alt={reason.title} className="w-full h-48 object-cover" />
              <div className="p-6">
                <h4 className="text-2xl font-bold mb-2">{reason.title}</h4>
                <p className="text-gray-600">{reason.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Komponen Team
const Team = () => {
  const teamMembers = [
    { name: 'John Doe', role: 'Farmer', img: 'https://placehold.co/300x300' },
    { name: 'Jane Smith', role: 'Agriculturist', img: 'https://placehold.co/300x300' },
    { name: 'Mark Wilson', role: 'Farm Manager', img: 'https://placehold.co/300x300' },
    { name: 'Sarah Brown', role: 'Horticulturist', img: 'https://placehold.co/300x300' },
  ];

  return (
    <section id="team" className="py-20">
      <div className="container mx-auto px-4 text-center">
        <h6 className="text-primary font-bold text-lg mb-2">OUR TEAM</h6>
        <h2 className="text-4xl font-bold mb-12">Meet Our Expert Team</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <div key={index} className="group">
              <div className="relative overflow-hidden rounded-lg">
                <img src={member.img} alt={member.name} className="w-full transition-transform duration-300 group-hover:scale-110" />
                <div className="absolute inset-0 bg-primary bg-opacity-80 flex items-center justify-center space-x-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a href="#" className="text-white text-xl hover:text-secondary"><FontAwesomeIcon icon={faFacebookF} /></a>
                  <a href="#" className="text-white text-xl hover:text-secondary"><FontAwesomeIcon icon={faTwitter} /></a>
                  <a href="#" className="text-white text-xl hover:text-secondary"><FontAwesomeIcon icon={faLinkedinIn} /></a>
                </div>
              </div>
              <div className="mt-4">
                <h4 className="text-xl font-bold">{member.name}</h4>
                <p className="text-gray-600">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Komponen Testimonial
const Testimonial = () => {
  const testimonials = [
    { name: 'Client Name', role: 'Profession', text: 'Dolor et eos labore, stet justo sed est sed. Diam sed sed dolor stet amet eirmod eos labore diam' },
    { name: 'Client Name', role: 'Profession', text: 'Dolor et eos labore, stet justo sed est sed. Diam sed sed dolor stet amet eirmod eos labore diam' },
    { name: 'Client Name', role: 'Profession', text: 'Dolor et eos labore, stet justo sed est sed. Diam sed sed dolor stet amet eirmod eos labore diam' },
  ];

  return (
    <section className="py-20 bg-light">
      <div className="container mx-auto px-4 text-center">
        <h6 className="text-primary font-bold text-lg mb-2">TESTIMONIAL</h6>
        <h2 className="text-4xl font-bold mb-12">What Our Clients Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white p-8 rounded-lg shadow-lg">
              <FontAwesomeIcon icon={faQuoteLeft} className="text-4xl text-secondary mb-4" />
              <p className="text-gray-600 italic mb-4">"{testimonial.text}"</p>
              <div className="flex items-center">
                <img src="https://placehold.co/50x50" alt={testimonial.name} className="rounded-full mr-4" />
                <div className="text-left">
                  <h5 className="font-bold">{testimonial.name}</h5>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Komponen Blog
const Blog = () => {
  const blogPosts = [
    { title: 'How to grow organic vegetables', date: 'Admin', comments: '3 Comments', img: 'https://placehold.co/400x250' },
    { title: 'Tips for sustainable farming', date: 'Admin', comments: '5 Comments', img: 'https://placehold.co/400x250' },
    { title: 'The future of agriculture', date: 'Admin', comments: '2 Comments', img: 'https://placehold.co/400x250' },
  ];

  return (
    <section id="blog" className="py-20">
      <div className="container mx-auto px-4 text-center">
        <h6 className="text-primary font-bold text-lg mb-2">BLOG POST</h6>
        <h2 className="text-4xl font-bold mb-12">Read Our Latest News</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <div key={index} className="bg-white rounded-lg overflow-hidden shadow-lg">
              <img src={post.img} alt={post.title} className="w-full h-48 object-cover" />
              <div className="p-6">
                <div className="text-sm text-gray-500 mb-2">
                  <span className="mr-4"><i className="far fa-user"></i> {post.date}</span>
                  <span><i className="far fa-comments"></i> {post.comments}</span>
                </div>
                <h4 className="text-xl font-bold mb-2">{post.title}</h4>
                <a href="#" className="text-primary font-bold hover:underline">Read More →</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Komponen Contact
const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-light">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h6 className="text-primary font-bold text-lg mb-2">CONTACT US</h6>
          <h2 className="text-4xl font-bold">Get In Touch With Us</h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <form>
                <div className="mb-4">
                  <input type="text" placeholder="Your Name" className="w-full p-3 border rounded-lg focus:outline-none focus:border-primary" />
                </div>
                <div className="mb-4">
                  <input type="email" placeholder="Your Email" className="w-full p-3 border rounded-lg focus:outline-none focus:border-primary" />
                </div>
                <div className="mb-4">
                  <input type="text" placeholder="Subject" className="w-full p-3 border rounded-lg focus:outline-none focus:border-primary" />
                </div>
                <div className="mb-4">
                  <textarea placeholder="Message" rows="5" className="w-full p-3 border rounded-lg focus:outline-none focus:border-primary"></textarea>
                </div>
                <button type="submit" className="bg-primary text-white font-bold py-3 px-8 rounded-full hover:bg-green-600 transition">
                  Send Message
                </button>
              </form>
            </div>
          </div>
          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <div className="bg-primary text-white p-3 rounded-full">
                <FontAwesomeIcon icon={faMapMarkerAlt} className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-xl">Address</h4>
                <p className="text-gray-600">123 Street, New York, USA</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="bg-primary text-white p-3 rounded-full">
                <FontAwesomeIcon icon={faPhone} className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-xl">Phone</h4>
                <p className="text-gray-600">+012 345 67890</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="bg-primary text-white p-3 rounded-full">
                <FontAwesomeIcon icon={faEnvelope} className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-xl">Email</h4>
                <p className="text-gray-600">info@example.com</p>
              </div>
            </div>
            <div className="mt-8">
              <iframe
                title="map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.15830869428!2d-74.119763973046!3d40.69767006734281!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2sbd!4v1629832896380!5m2!1sen!2sbd"
                width="100%"
                height="250"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                className="rounded-lg shadow-lg"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Komponen Footer
const Footer = () => {
  return (
    <footer className="bg-dark text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">Farm<span className="text-secondary">ix</span></h3>
            <p className="text-gray-400">
              Diam dolor diam ipsum sit. Aliqu diam amet diam et eos. Clita erat ipsum et lorem et sit, sed stet lorem sit clita duo justo magna dolore erat amet
            </p>
            <div className="flex space-x-3 mt-4">
              <a href="#" className="bg-gray-700 hover:bg-primary p-2 rounded-full transition"><FontAwesomeIcon icon={faTwitter} /></a>
              <a href="#" className="bg-gray-700 hover:bg-primary p-2 rounded-full transition"><FontAwesomeIcon icon={faFacebookF} /></a>
              <a href="#" className="bg-gray-700 hover:bg-primary p-2 rounded-full transition"><FontAwesomeIcon icon={faLinkedinIn} /></a>
              <a href="#" className="bg-gray-700 hover:bg-primary p-2 rounded-full transition"><FontAwesomeIcon icon={faInstagram} /></a>
            </div>
          </div>
          <div>
            <h4 className="text-xl font-bold mb-4">Get In Touch</h4>
            <p className="text-gray-400 mb-2"><i className="fas fa-map-marker-alt mr-2"></i> 123 Street, New York, USA</p>
            <p className="text-gray-400 mb-2"><i className="fas fa-phone-alt mr-2"></i> +012 345 67890</p>
            <p className="text-gray-400"><i className="fas fa-envelope mr-2"></i> info@example.com</p>
          </div>
          <div>
            <h4 className="text-xl font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-primary">About Us</a></li>
              <li><a href="#" className="hover:text-primary">Contact Us</a></li>
              <li><a href="#" className="hover:text-primary">Our Services</a></li>
              <li><a href="#" className="hover:text-primary">Terms & Condition</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xl font-bold mb-4">Newsletter</h4>
            <p className="text-gray-400 mb-4">Dolor amet sit justo amet elitr clita ipsum elitr est.</p>
            <form className="flex">
              <input type="email" placeholder="Your email" className="w-full p-2 rounded-l text-black" />
              <button className="bg-primary hover:bg-green-600 text-white px-4 py-2 rounded-r transition">
                SignUp
              </button>
            </form>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-12 pt-8 text-center text-gray-400">
          <p>&copy; Your Site Name, All Right Reserved. Designed By <a href="https://htmlcodex.com" className="text-primary">HTML Codex</a></p>
        </div>
      </div>
    </footer>
  );
};


// Komponen Utama LandingPage yang menampilkan semuanya
const LandingPage = () => {
  return (
    <div className="font-sans">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <WhyChooseUs />
        <Team />
        <Testimonial />
        <Blog />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default LandingPage;