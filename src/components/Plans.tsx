import Image from "next/image";
import React from "react";
import logo from "@/../public/images/logos/brightview.svg";
import { FaCheck, FaTimes } from "react-icons/fa";

const Plans: React.FC = () => {
  return (
    <div className="w-full bg-white pb-12 sm:pb-16 lg:pb-20">
      {/* Header Section */}
      <div className="relative w-full h-[150px] sm:h-[200px] lg:h-[250px] flex items-center justify-center">
        <div className="absolute inset-0 w-full h-full">
          <Image
            src="/images/shapes/blue-triangle.png"
            alt="background shape"
            width={1920}
            height={576}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 container-box flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-8 pb-8 sm:pb-16 pt-4 sm:pt-5">
          <div className="w-[140px] sm:w-[200px] lg:w-[260px]">
            <Image
              src={logo}
              alt="Brightview Logo"
              width={260}
              height={100}
              className="w-full h-auto object-contain"
            />
          </div>
          <h2 className="text-white text-2xl sm:text-3xl lg:text-[40px] lg:leading-[60px] font-black font-montserrat">
            Service Plans
          </h2>
        </div>
      </div>

      {/* Slogan */}
      <div className="container-box px-4 text-center mt-8 sm:mt-12 mb-8 sm:mb-12 lg:mb-24">
        <h3 className="text-primary-light text-xl sm:text-2xl lg:text-[40px] font-bold font-montserrat leading-snug lg:leading-[50px]">
          Keep your views brighter and your costs lower{" "}
          <br className="hidden lg:block" />
          with our Brightview membership plans
        </h3>
      </div>

      {/* Pricing Cards */}
      <div className="container-box px-4 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 lg:gap-12">
        {/* Monthly Card */}
        <div className="bg-white rounded-[20px] shadow-[0_0_15px_rgba(0,0,0,0.08)] py-11 px-8 flex flex-col items-center text-center">
          <h4 className="text-primary-light text-base lg:text-[22px] font-bold font-montserrat uppercase tracking-wide mb-4.5">
            MONTHLY
          </h4>
          <div className="text-[#043353] text-3xl lg:text-[40px] font-black font-montserrat mb-2">
            $150 OFF
          </div>
          <div className="text-[#043353] text-xs lg:text-base font-medium font-montserrat uppercase mb-5">
            PER CLEANING
          </div>

          <ul className="space-y-3 mb-8 w-full text-left pl-2 lg:pl-6">
            <li className="flex items-center gap-3">
              <FaCheck className="text-[#28EFC3] shrink-0" />
              <span className="text-xs sm:text-sm font-medium font-montserrat text-black">
                FREE BrightView Dust Block Window Shampoo
              </span>
            </li>
            <li className="flex items-center gap-3">
              <FaCheck className="text-[#28EFC3] shrink-0" />
              <span className="text-xs sm:text-sm font-medium font-montserrat text-black">
                7 Day Dust and Rain Guarantee
              </span>
            </li>
            <li className="flex items-center gap-3">
              <FaCheck className="text-[#28EFC3] shrink-0" />
              <span className="text-xs sm:text-sm font-medium font-montserrat text-black">
                FREE Hard Water Removal
              </span>
            </li>
          </ul>

          <button className="bg-linear-to-r from-[#5BACF5] to-[#3050A7] cursor-pointer text-white font-bold font-montserrat py-3 px-8 lg:px-10 rounded-full text-sm mt-auto uppercase">
            GET YOUR QUOTE
          </button>
        </div>

        {/* Quarterly Card */}
        {/* Quarterly Card */}
        <div className="bg-white rounded-[20px] shadow-[0_0_15px_rgba(0,0,0,0.08)] py-11 px-8 flex flex-col items-center text-center">
          <h4 className="text-primary-light text-base lg:text-[22px] font-bold font-montserrat uppercase tracking-wide mb-4.5">
            QUARTERLY
          </h4>
          <div className="text-[#043353] text-3xl lg:text-[40px] font-black font-montserrat mb-2">
            $100 OFF
          </div>
          <div className="text-[#043353] text-xs lg:text-base font-medium font-montserrat uppercase mb-5">
            PER CLEANING
          </div>

          <ul className="space-y-3 mb-8 w-full text-left pl-2 lg:pl-6">
            <li className="flex items-center gap-3">
              <FaCheck className="text-[#28EFC3] shrink-0" />
              <span className="text-xs sm:text-sm font-medium font-montserrat text-black">
                FREE BrightView Dust Block Window Shampoo
              </span>
            </li>
            <li className="flex items-center gap-3">
              <FaCheck className="text-[#28EFC3] shrink-0" />
              <span className="text-xs sm:text-sm font-medium font-montserrat text-black">
                7 Day Dust and Rain Guarantee
              </span>
            </li>
            <li className="flex items-center gap-3">
              <FaCheck className="text-[#28EFC3] shrink-0" />
              <span className="text-xs sm:text-sm font-medium font-montserrat text-black">
                FREE Hard Water Removal
              </span>
            </li>
          </ul>

          <button className="bg-linear-to-r from-[#5BACF5] to-[#3050A7] cursor-pointer text-white font-bold font-montserrat py-3 px-8 lg:px-10 rounded-full text-sm mt-auto uppercase">
            GET YOUR QUOTE
          </button>
        </div>

        {/* Biannual Card */}
        <div className="bg-white rounded-[20px] shadow-[0_0_15px_rgba(0,0,0,0.08)] py-11 px-8 flex flex-col items-center text-center">
          <h4 className="text-primary-light text-base lg:text-[22px] font-bold font-montserrat uppercase tracking-wide mb-4.5">
            BIANNUAL
          </h4>
          <div className="text-[#043353] text-3xl lg:text-[40px] font-black font-montserrat mb-2">
            $50 OFF
          </div>
          <div className="text-[#043353] text-xs lg:text-base font-medium font-montserrat uppercase mb-5">
            PER CLEANING
          </div>

          <ul className="space-y-3 mb-8 w-full text-left pl-2 lg:pl-6">
            <li className="flex items-center gap-3">
              <FaTimes className="text-red-500 shrink-0" />
              <span className="text-xs sm:text-sm font-medium font-montserrat text-black">
                FREE BrightView Dust Block Window Shampoo
              </span>
            </li>
            <li className="flex items-center gap-3">
              <FaTimes className="text-red-500 shrink-0" />
              <span className="text-xs sm:text-sm font-medium font-montserrat text-black">
                7 Day Rain and Dust Guarantee
              </span>
            </li>
            <li className="flex items-center gap-3">
              <FaTimes className="text-red-500 shrink-0" />
              <span className="text-xs sm:text-sm font-medium font-montserrat text-black">
                FREE Hard Water Removal
              </span>
            </li>
          </ul>

          <button className="bg-linear-to-r from-[#5BACF5] to-[#3050A7] cursor-pointer text-white font-bold font-montserrat py-3 px-8 lg:px-10 rounded-full text-sm mt-auto uppercase">
            GET YOUR QUOTE
          </button>
        </div>
      </div>
    </div>
  );
};

export default Plans;
