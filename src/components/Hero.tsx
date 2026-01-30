import Image from "next/image";
import Link from "next/link";
import React from "react";
import yelp from "@/../public/images/logos/companies/yelp.png";
import angis from "@/../public/images/logos/companies/angis.png";
import facebook from "@/../public/images/logos/companies/facebook.png";
import google from "@/../public/images/logos/companies/google.png";
import yahoo from "@/../public/images/logos/companies/yahoo.png";
const Hero: React.FC = () => {
  return (
    <div className="flex flex-col w-full">
      <div className="relative w-full h-[400px] sm:h-[500px] md:h-[600px] lg:h-[690px]">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="/images/hero-crop-overlay.png"
            alt="Hero"
            width={1920}
            height={690}
            className="w-full h-full object-cover"
            priority
          />
        </div>

        {/* Content Overlay - Centered */}
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4 sm:px-6 md:px-8">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[50px] font-montserrat font-black text-white leading-tight sm:leading-[1.2] lg:leading-[60px] mb-3 sm:mb-4 lg:mb-5.5 text-center max-w-4xl">
            <span className="font-bold">LET US</span> PROVE WHY <br />
            WE ARE THE #1 <br /> CHOICE IN VEGAS
          </h1>
          <p className="font-montserrat text-center font-medium text-sm sm:text-base md:text-lg lg:text-lg text-white leading-relaxed sm:leading-normal lg:leading-[27px] mb-5 sm:mb-6 lg:mb-8.5 max-w-3xl px-2">
            AND WHY CUSTOMERS CHOOSE OUR{" "}
            <span className="text-primary-light">
              <Link href="#" className="hover:underline">
                SERVICE PLANS
              </Link>
            </span>{" "}
            OVER ANY OTHER <br className="hidden sm:block" /> WINDOW CLEANING
            COMPANY IN LAS VEGAS
          </p>
          <button className="bg-primary cursor-pointer text-white py-3 px-6 sm:py-4 sm:px-8 lg:py-5 lg:px-10 font-roboto font-medium text-sm sm:text-base lg:text-lg rounded-[5px] hover:bg-primary/90 transition-colors">
            PRICING
          </button>
        </div>
      </div>

      {/* Trust Badges / Logo Bar */}
      <div className="w-full bg-white py-3 sm:py-4 md:py-6 lg:py-8">
        <div className="container-box px-4">
          {/* First row - 4 logos on mobile, all on desktop */}
          <div className="flex flex-wrap justify-center items-center gap-3 sm:gap-4 md:gap-6 lg:gap-10">
            <div className="h-6 sm:h-7 md:h-9 lg:h-12 flex items-center justify-center">
              <Image
                src={yelp}
                alt="Yelp 5 Star Company"
                className="h-full w-auto object-contain"
              />
            </div>
            <div className="h-5 sm:h-6 md:h-7 lg:h-10 flex items-center justify-center">
              <Image
                src={angis}
                alt="Angie's List"
                className="h-full w-auto object-contain"
              />
            </div>
            <div className="h-6 sm:h-7 md:h-9 lg:h-12 flex items-center justify-center">
              <Image
                src={facebook}
                alt="Facebook Reviews"
                className="h-full w-auto object-contain"
              />
            </div>
            <div className="h-6 sm:h-7 md:h-9 lg:h-12 flex items-center justify-center">
              <Image
                src={google}
                alt="Google Reviews"
                className="h-full w-auto object-contain"
              />
            </div>
            <div className="h-5 sm:h-6 md:h-7 lg:h-10 flex items-center justify-center">
              <Image
                src={yahoo}
                alt="Yahoo Local"
                className="h-full w-auto object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
