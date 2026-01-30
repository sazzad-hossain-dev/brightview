import Image from "next/image";
import React from "react";
import { FaFacebook, FaInstagram } from "react-icons/fa";

const Footer: React.FC = () => {
  const neighborhoods = [
    "Las Vegas",
    "Downtown Las Vegas",
    "The Strip",
    "Fremont Street",
    "Arts District",
    "Paradise",
    "Winchester",
    "Spring Valley",
    "Enterprise",
    "Summerlin",
    "Summerlin South",
    "Summerlin West",
    "Centennial Hills",
    "Lone Mountain",
    "Skye Canyon",
    "North Las Vegas",
    "Aliante",
    "Centennial",
    "Craig Ranch",
    "Tule Springs",
    "Henderson",
    "Green Valley",
    "Green Valley Ranch",
    "Seven Hills",
    "Anthem",
    "Lake Las Vegas",
    "Whitney",
    "Whitney Ranch",
    "MacDonald Ranch",
    "Boulder City",
    "Sloan",
    "Jean",
    "Blue Diamond",
    "Sunrise Manor",
    "Whitey Mesa",
    "Frenchman Mountain",
    "Hollywood Hills",
    "Scotch 80s",
    "Highlands",
    "Mountains Edge",
    "Inspirada",
    "Providence",
    "Paradise Valley",
    "Silverado Ranch",
  ];

  return (
    <footer className="w-full">
      {/* Mobile/Tablet Layout (default) - Stacked, no overlay */}
      <div className="lg:hidden">
        {/* Background Image Section */}
        <div className="relative w-full">
          <Image
            src="/images/footer-bg.png"
            alt="Las Vegas neighborhoods"
            width={1920}
            height={600}
            className="w-full h-auto object-cover block min-h-[200px]"
            priority
          />
        </div>

        {/* Content Section - Flows naturally */}
        <div className="bg-[#2C3E50] py-6 sm:py-10 px-4">
          <div className="container-box">
            <div className="flex flex-col md:flex-row items-center gap-6 sm:gap-8">
              {/* Left Content */}
              <div className="w-full md:w-1/2 text-white text-center md:text-left">
                <h2 className="text-lg sm:text-xl md:text-3xl font-bold font-montserrat mb-3 sm:mb-4 leading-tight">
                  Las Vegas Neighborhoods We Service
                </h2>

                <p className="text-[10px] sm:text-xs md:text-sm font-montserrat font-normal mb-4 sm:mb-6 leading-loose opacity-90">
                  {neighborhoods.join(" • ")}
                </p>

                <button className="bg-linear-to-r from-[#5BACF5] to-[#3050A7] cursor-pointer text-white font-bold font-montserrat py-2.5 sm:py-3 px-6 sm:px-10 rounded-[5px] uppercase tracking-wide text-xs sm:text-sm">
                  GET QUOTE
                </button>
              </div>

              {/* Right Content - Map Image */}
              <div className="w-full md:w-1/2 flex justify-center">
                <div className="relative w-full max-w-[320px] sm:max-w-[380px]">
                  <Image
                    src="/images/footer-hero.png"
                    alt="Las Vegas service area map"
                    width={500}
                    height={400}
                    className="w-full h-auto object-contain rounded-lg"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop Layout (lg+) - Overlay design */}
      <div className="hidden lg:block relative w-full">
        {/* Background Image - Relative, drives the height */}
        <Image
          src="/images/footer-bg.png"
          alt="Las Vegas neighborhoods"
          width={1920}
          height={600}
          className="w-full h-auto object-cover block"
          priority
        />

        {/* Content - Absolute positioned on top */}
        <div className="absolute inset-0 z-10 container-box px-4 flex flex-row items-start pt-16 gap-12">
          {/* Left Content */}
          <div className="w-1/2 text-white">
            <h2 className="text-[40px] font-bold font-montserrat mb-6 leading-tight">
              Las Vegas Neighborhoods <br />
              We Service
            </h2>

            <p className="text-xs font-montserrat font-normal mb-6 leading-relaxed opacity-90 max-w-lg">
              {neighborhoods.join(" | ")}
            </p>

            <button className="bg-linear-to-r from-[#5BACF5] to-[#3050A7] cursor-pointer text-white font-bold font-montserrat py-3 px-10 rounded-[5px] uppercase tracking-wide text-sm">
              GET QUOTE
            </button>
          </div>

          {/* Right Content - Map Image */}
          <div className="w-1/2 flex justify-end">
            <div className="relative w-full max-w-[500px]">
              <Image
                src="/images/footer-hero.png"
                alt="Las Vegas service area map"
                width={500}
                height={400}
                className="w-full h-auto object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-primary py-3 sm:py-4 px-4">
        <div className="container-box flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
          {/* Copyright */}
          <p className="text-white text-xs sm:text-sm font-montserrat">
            ©brightviewclean.com 2026
          </p>

          {/* Social Icons */}
          <div className="flex flex-row lg:flex-col items-center gap-4">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-gray-300 transition-colors"
            >
              <FaFacebook className="text-xl sm:text-2xl" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-gray-300 transition-colors"
            >
              <FaInstagram className="text-xl sm:text-2xl" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
