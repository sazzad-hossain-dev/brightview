import Image from "next/image";
import React from "react";
import logo1 from "@/../public/images/logos/whyus/logo1.png";
import logo2 from "@/../public/images/logos/whyus/logo2.png";
import logo3 from "@/../public/images/logos/whyus/logo3.png";
import logo4 from "@/../public/images/logos/whyus/logo4.png";
import { FaCheckCircle } from "react-icons/fa";

const WhyUs: React.FC = () => {
  return (
    <div className="w-full bg-white pt-4 sm:pt-6 lg:pt-7.5 pb-8 sm:pb-12 lg:pb-20">
      <div className="container-box grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
        {/* Left Column - What's Included */}
        <div className="w-full bg-primary-light rounded-[10px] px-5 sm:px-7.5 pt-8 sm:pt-12.5 text-white flex flex-col h-full">
          <h2 className="text-2xl sm:text-3xl lg:text-[40px] font-bold font-montserrat mb-6 sm:mb-8">
            What&apos;s Included?
          </h2>

          <ul className="space-y-2 sm:space-y-1 mb-6 sm:mb-8">
            {[
              "Streak-Free Interior & Exterior Window Wash, Including Sliding Doors & Screens",
              "Deep Clean With Proprietary Dust Block Window Shampoo",
              "7 Day Rain and Dust Guarantee",
              "Premium Standard Worksmanship",
              "Water stain treatment and spot elimination",
            ].map((item, index) => (
              <li key={index} className="flex items-start gap-2 sm:gap-3">
                <span className="mt-0.5 sm:mt-1 shrink-0">
                  <FaCheckCircle className="text-white text-base sm:text-lg" />
                </span>
                <span className="font-montserrat font-medium text-sm sm:text-base leading-snug sm:leading-[24px]">
                  {item}
                </span>
              </li>
            ))}
          </ul>

          <div className="mb-6 sm:mb-8">
            <p className="text-[11px] sm:text-xs lg:text-sm font-montserrat mb-6 sm:mb-8 pr-2.5 leading-relaxed lg:leading-[24px]">
              *all quote prices are based on the square footage of surface areas
              being serviced
            </p>
            <div className="flex justify-center">
              <button className="bg-[#E890C3] cursor-pointer hover:bg-[#d66b96] transition-colors text-white font-roboto font-medium py-4 sm:py-5 lg:py-6 px-8 sm:px-10 lg:px-12 rounded-[6px] uppercase text-sm sm:text-base lg:text-xl">
                Get in Touch
              </button>
            </div>
          </div>
        </div>

        {/* Right Column - Why Us */}
        <div className="w-full flex flex-col whyus-card-shadow rounded-[10px] py-12.5 px-7.5">
          <h2 className="text-2xl sm:text-3xl text-center lg:text-left lg:text-[40px] font-bold font-montserrat text-primary-light mb-4 lg:mb-10 lg:pl-2">
            Why Us?
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 grow">
            {[
              {
                icon: logo1,
                title: "Trusted and Experienced",
                width: 60,
                height: 60,
              },
              {
                icon: logo2,
                title: "Reliable & Fully Insured",
                width: 70,
                height: 60,
              },
              {
                icon: logo3,
                title: "Customer Satisfaction",
                width: 60,
                height: 75,
              },
              { icon: logo4, title: "No Contracts", width: 60, height: 70 },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white border border-gray-100 shadow-sm rounded-[10px] px-7.5 pt-5 pb-10 flex flex-col items-center justify-center text-center h-[200px] hover:shadow-md transition-shadow"
              >
                <div className="mb-4 h-16 flex items-end justify-center">
                  <Image
                    src={item.icon}
                    alt={item.title}
                    width={item.width}
                    height={item.height}
                    className="object-contain"
                  />
                </div>
                <h3 className="text-primary-light font-montserrat font-medium text-xl leading-tight">
                  {item.title.includes("&") ? (
                    <>
                      Reliable & <br /> Fully Insured
                    </>
                  ) : item.title === "Trusted and Experienced" ? (
                    <>
                      Trusted and <br /> Experienced
                    </>
                  ) : item.title === "Customer Satisfaction" ? (
                    <>
                      Customer <br /> Satisfaction
                    </>
                  ) : (
                    item.title
                  )}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhyUs;
