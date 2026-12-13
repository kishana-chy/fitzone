
import { useState } from "react";
import Footer from "./footer.jsx";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const services = [
    {
      title: "Weight Training",
      image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61",
      description: "Build strength and muscles with our professional weight training programs.",
    },
    {
      title: "Cardio Training",
      image: "https://images.unsplash.com/photo-1538805060514-97d9cc17730c",
      description: "Improve your stamina and fitness with our cardio training sessions.",
    },
    {
      title: "Personal Training",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b",
      description: "Get personal guidance from our experienced fitness trainers.",
    },
    {
      title: "Fitness Training",
      image: "https://images.unsplash.com/photo-1518611012118-696072aa579a",
      description: "Enjoy complete fitness programs designed for your lifestyle.",
    },
  ];

  const trainers = [
    {
      name: "John Smith",
      role: "Head Trainer",
      experience: "8 Years Experience",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48",
    },
    {
      name: "David Miller",
      role: "Fitness Coach",
      experience: "6 Years Experience",
      image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61",
    },
    {
      name: "Michael Lee",
      role: "Personal Trainer",
      experience: "5 Years Experience",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b",
    },
    {
      name: "James Wilson",
      role: "Strength Coach",
      experience: "7 Years Experience",
      image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438",
    },
  ];

  const gallery = [
    "https://images.unsplash.com/photo-1534438327276-14e5300c3a48",
    "https://images.unsplash.com/photo-1534368270820-9de3d8053204",
    "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61",
    "https://images.unsplash.com/photo-1517836357463-d25dfeac3438",
    "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b",
    "https://images.unsplash.com/photo-1534258936925-c58bed479fcb",
  ];

  const navLinks = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Services", "#services"],
    ["Trainers", "#trainers"],
    ["Gallery", "#gallery"],
    ["Contact", "#contact"],
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">

      {/* NAVBAR */}
      <nav className="relative z-50 flex justify-between items-center px-4 sm:px-8 lg:px-16 py-5 bg-black">

        <h1 className="text-2xl sm:text-3xl font-bold text-orange-500">
          FITZONE
        </h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-4 lg:gap-7">
          {navLinks.map(([name, link]) => (
            <a
              key={name}
              href={link}
              className="hover:text-orange-500 transition"
            >
              {name}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="hidden md:block bg-orange-500 px-5 lg:px-6 py-3 rounded-lg hover:bg-orange-600"
        >
          Join Now
        </a>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-3xl text-orange-500"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        {/* Mobile Dropdown */}
        {menuOpen && (
          <div className="absolute top-full left-0 w-full bg-zinc-900 flex flex-col p-6 gap-5 md:hidden shadow-xl">
            {navLinks.map(([name, link]) => (
              <a
                key={name}
                href={link}
                onClick={() => setMenuOpen(false)}
                className="hover:text-orange-500"
              >
                {name}
              </a>
            ))}

            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="bg-orange-500 text-center py-3 rounded-lg"
            >
              Join Now
            </a>
          </div>
        )}

      </nav>

      {/* HERO SECTION */}
      <section
        id="home"
        className="min-h-[85vh] flex flex-col md:flex-row items-center justify-between gap-10 px-4 sm:px-8 lg:px-20 py-12"
      >

        <div className="w-full md:w-1/2">

          <h3 className="text-orange-500 text-lg sm:text-xl font-bold mb-5">
            WELCOME TO FITZONE
          </h3>

          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold mb-6">
            BUILD YOUR
            <span className="text-orange-500"> BODY</span>
            <br />
            BUILD YOUR
            <span className="text-orange-500"> FUTURE</span>
          </h1>

          <p className="text-gray-400 text-base sm:text-lg mb-8">
            Transform your body and achieve your fitness goals
            with our professional trainers.
          </p>

          <a
            href="#services"
            className="inline-block bg-orange-500 px-8 py-4 rounded-lg font-bold hover:bg-orange-600"
          >
            GET STARTED
          </a>

        </div>

        <div className="w-full md:w-1/2">
          <img
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48"
            alt="Modern Gym"
            className="w-full h-64 sm:h-80 lg:h-[450px] object-cover rounded-2xl shadow-2xl"
          />
        </div>

      </section>

      {/* ABOUT SECTION */}
      <section
        id="about"
        className="bg-zinc-950 py-16 sm:py-20 lg:py-24 px-4 sm:px-8 lg:px-20"
      >

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14 items-center">

          <img
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48"
            alt="FitZone Gym"
            className="w-full h-64 sm:h-80 lg:h-[420px] object-cover rounded-2xl"
          />

          <div>

            <h3 className="text-orange-500 font-bold text-xl mb-4">
              ABOUT FITZONE
            </h3>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-6">
              WE HELP YOU BUILD
              <span className="text-orange-500"> YOUR BEST SELF</span>
            </h2>

            <p className="text-gray-400 leading-8 mb-6">
              Welcome to FitZone, your fitness destination.
              We provide a friendly environment, modern equipment
              and professional guidance to help you achieve
              your fitness goals.
            </p>

            <p className="text-gray-400 leading-8 mb-8">
              Whether you are a beginner or an experienced
              fitness enthusiast, we are here to support
              your fitness journey.
            </p>

            <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-8">

              <div>
                <h3 className="text-2xl sm:text-3xl font-bold text-orange-500">
                  5+
                </h3>
                <p className="text-gray-400 text-xs sm:text-sm">
                  Years Experience
                </p>
              </div>

              <div>
                <h3 className="text-2xl sm:text-3xl font-bold text-orange-500">
                  10+
                </h3>
                <p className="text-gray-400 text-xs sm:text-sm">
                  Expert Trainers
                </p>
              </div>

              <div>
                <h3 className="text-2xl sm:text-3xl font-bold text-orange-500">
                  500+
                </h3>
                <p className="text-gray-400 text-xs sm:text-sm">
                  Happy Members
                </p>
              </div>

            </div>

            <a
              href="#contact"
              className="inline-block bg-orange-500 hover:bg-orange-600 px-8 py-4 rounded-lg font-bold"
            >
              LEARN MORE
            </a>

          </div>

        </div>
      </section>

      {/* SERVICES SECTION */}
      <section
        id="services"
        className="bg-black py-16 sm:py-20 lg:py-24 px-4 sm:px-8 lg:px-20"
      >

        <div className="text-center mb-12 sm:mb-16">

          <h3 className="text-orange-500 text-xl font-bold mb-4">
            OUR SERVICES
          </h3>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold">
            WHAT WE <span className="text-orange-500">OFFER</span>
          </h2>

          <p className="text-gray-400 mt-5">
            We provide the best fitness services for your body.
          </p>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">

          {services.map((service) => (
            <div
              key={service.title}
              className="bg-zinc-900 rounded-2xl overflow-hidden hover:-translate-y-2 transition duration-300"
            >

              <img
                src={service.image}
                alt={service.title}
                className="w-full h-52 sm:h-56 object-cover"
              />

              <div className="p-5 sm:p-6">

                <h3 className="text-xl sm:text-2xl font-bold text-orange-500 mb-4">
                  {service.title}
                </h3>

                <p className="text-gray-400 mb-6">
                  {service.description}
                </p>

                <a
                  href="#contact"
                  className="text-orange-500 font-bold hover:text-white"
                >
                  LEARN MORE →
                </a>

              </div>
            </div>
          ))}

        </div>
      </section>

      {/* TRAINERS SECTION */}
      <section
        id="trainers"
        className="bg-zinc-950 py-16 sm:py-20 lg:py-24 px-4 sm:px-8 lg:px-20"
      >

        <div className="text-center mb-12 sm:mb-16">

          <h3 className="text-orange-500 text-xl font-bold mb-4">
            OUR TEAM
          </h3>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold">
            MEET OUR <span className="text-orange-500">TRAINERS</span>
          </h2>

          <p className="text-gray-400 mt-5">
            Meet our professional and experienced fitness trainers.
          </p>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">

          {trainers.map((trainer) => (
            <div
              key={trainer.name}
              className="bg-zinc-900 rounded-2xl overflow-hidden text-center hover:-translate-y-2 transition duration-300"
            >

              <img
                src={trainer.image}
                alt={trainer.name}
                className="w-full h-64 sm:h-72 object-cover"
              />

              <div className="p-6">

                <h3 className="text-xl sm:text-2xl font-bold text-orange-500">
                  {trainer.name}
                </h3>

                <p className="text-gray-400 mt-2">
                  {trainer.role}
                </p>

                <p className="text-gray-500 mt-3">
                  {trainer.experience}
                </p>

              </div>
            </div>
          ))}

        </div>
      </section>

      {/* GALLERY SECTION */}
      <section
        id="gallery"
        className="bg-black py-16 sm:py-20 lg:py-24 px-4 sm:px-8 lg:px-20"
      >

        <div className="text-center mb-12 sm:mb-16">

          <h3 className="text-orange-500 text-xl font-bold mb-4">
            OUR GALLERY
          </h3>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold">
            OUR GYM <span className="text-orange-500">MOMENTS</span>
          </h2>

          <p className="text-gray-400 mt-5">
            Explore our gym, equipment and fitness activities.
          </p>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">

          {gallery.map((image, index) => (
            <div
              key={image}
              className="overflow-hidden rounded-xl"
            >

              <img
                src={image}
                alt={`Gym Gallery ${index + 1}`}
                className="w-full h-64 sm:h-72 object-cover hover:scale-110 transition duration-500"
              />

            </div>
          ))}

        </div>
      </section>

      {/* CONTACT SECTION */}
      <section
        id="contact"
        className="bg-zinc-950 py-16 sm:py-20 lg:py-24 px-4 sm:px-8 lg:px-20"
      >

        <div className="text-center mb-12 sm:mb-16">

          <h3 className="text-orange-500 text-xl font-bold mb-4">
            CONTACT US
          </h3>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold">
            GET IN <span className="text-orange-500">TOUCH</span>
          </h2>

          <p className="text-gray-400 mt-5">
            Have questions? Contact us today.
          </p>

        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12">

          {/* Contact Information */}
          <div>

            <h2 className="text-2xl sm:text-3xl font-bold mb-8">
              Let's Talk About Your Fitness Goals
            </h2>

            <div className="space-y-6">

              <div>
                <h3 className="text-orange-500 font-bold text-xl">
                  Address
                </h3>
                <p className="text-gray-400 mt-2">
                  Dhamgadhi-3, Kailali, Nepal
                </p>
              </div>

              <div>
                <h3 className="text-orange-500 font-bold text-xl">
                  Phone
                </h3>
                <p className="text-gray-400 mt-2">
                  +977 9814644230
                </p>
              </div>

              <div>
                <h3 className="text-orange-500 font-bold text-xl">
                  Email
                </h3>
                <p className="text-gray-400 mt-2">
                  info@fitzone.com
                </p>
              </div>

            </div>

          </div>

          {/* Contact Form */}
          <form
            className="bg-zinc-900 p-5 sm:p-8 rounded-2xl"
            onSubmit={(e) => {
              e.preventDefault();
              alert("Thank you! Your message has been received.");
              e.target.reset();
            }}
          >

            <div className="mb-5">
              <label className="block mb-2">Your Name</label>

              <input
                type="text"
                placeholder="Enter your name"
                required
                className="w-full p-3 sm:p-4 bg-black border border-gray-700 rounded-lg outline-none focus:border-orange-500"
              />
            </div>

            <div className="mb-5">
              <label className="block mb-2">Your Email</label>

              <input
                type="email"
                placeholder="Enter your email"
                required
                className="w-full p-3 sm:p-4 bg-black border border-gray-700 rounded-lg outline-none focus:border-orange-500"
              />
            </div>

            <div className="mb-5">
              <label className="block mb-2">Phone Number</label>

              <input
                type="tel"
                placeholder="Enter your phone number"
                className="w-full p-3 sm:p-4 bg-black border border-gray-700 rounded-lg outline-none focus:border-orange-500"
              />
            </div>

            <div className="mb-6">
              <label className="block mb-2">Your Message</label>

              <textarea
                rows="5"
                placeholder="Write your message..."
                required
                className="w-full p-3 sm:p-4 bg-black border border-gray-700 rounded-lg outline-none focus:border-orange-500"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-orange-500 hover:bg-orange-600 py-4 rounded-lg font-bold"
            >
              SEND MESSAGE
            </button>

          </form>

        </div>
      </section>

      {/* FOOTER */}
      <Footer />

    </div>
  );
}

export default App;
