import Image from "next/image";
import React from "react";

const Exparts: React.FC = () => {
  return (
    <div className="w-full">
      {/* Top Blue Section - Mobile: stacked layout, Desktop: overlay layout */}

      {/* Mobile/Tablet Layout (default) - Blue section with hero image, no background shape */}
      <div className="lg:hidden">
        {/* Full Blue Section with Hero Image and Text */}
        <div className="bg-primary py-8 sm:py-10 md:py-12 px-4 text-center text-white">
          <div className="container-box">
            {/* Hero Image */}
            <div className="flex justify-center mb-6 sm:mb-8">
              <div className="relative w-[200px] sm:w-[280px] md:w-[350px] h-[220px] sm:h-[300px] md:h-[380px]">
                <Image
                  src="/images/expart-hero.png"
                  alt="Brightview Expert"
                  fill
                  className="object-contain"
                />
              </div>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-montserrat mb-4 sm:mb-6">
              We Are The Experts
            </h2>
            <p className="text-sm sm:text-base md:text-lg font-montserrat font-normal mb-6 sm:mb-8 leading-relaxed max-w-2xl mx-auto">
              Our company is fully bonded and insured, which means you have
              peace of mind when you hire us as your window cleaning company. We
              put customer service and satisfaction as our top priority in this
              business, and we&apos;ll go above and beyond to ensure that you
              love the work that we do. We are Vegas&apos;s local source for
              premier window cleaning. No job is EVER too big or too small for
              Brightview Window Cleaners.
            </p>
            <button className="bg-[#E890C3] cursor-pointer hover:bg-[#d66b96] transition-colors text-white font-montserrat font-bold py-3 sm:py-4 px-8 sm:px-10 rounded-[5px] uppercase tracking-wide text-sm sm:text-base">
              FREE ESTIMATE
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Layout (lg+) - Original overlay design */}
      <div className="hidden lg:block relative w-full mb-20">
        {/* Background Shape - Relative, drives the height */}
        <Image
          src="/images/shapes/expart.png"
          alt="background shape"
          width={1920}
          height={800}
          className="w-full h-auto object-cover block"
          priority
        />

        {/* Content - Absolute positioned on top of background */}
        <div className="absolute inset-0 z-10 container-box px-4 flex flex-row pt-24 gap-20">
          {/* Left Image */}
          <div className="w-1/2 flex justify-end">
            <div className="relative w-[520px] h-[470px]">
              <Image
                src="/images/expart-hero.png"
                alt="Brightview Expert"
                fill
                className="object-contain"
              />
            </div>
          </div>

          {/* Right Content */}
          <div className="w-1/2 text-left text-white">
            <h2 className="text-[40px] font-bold font-montserrat mb-5 pt-10">
              We Are The Experts
            </h2>
            <p className="text-base font-montserrat font-normal mb-6 leading-normal max-w-xl">
              Our company is fully bonded and insured, which means you have
              peace of mind when you hire us as your window cleaning company. We
              put customer service and satisfaction as our top priority in this
              business, and we&apos;ll go above and beyond to ensure that you
              love the work that we do. We are Vegas&apos;s local source for
              premier window cleaning. No job is EVER too big or too small for
              Brightview Window Cleaners.
            </p>
            <div className="flex justify-start">
              <button className="bg-[#E890C3] cursor-pointer hover:bg-[#d66b96] transition-colors text-white font-montserrat font-bold py-3 px-8 rounded-[5px] uppercase tracking-wide text-sm">
                FREE ESTIMATE
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom White Section - Car Card */}
      <div className="bg-white pb-12 sm:pb-16 lg:pb-20 relative z-20 px-4">
        <div className="container-box max-w-5xl mx-auto bg-white rounded-[20px] sm:rounded-[40px] shadow-[0_0_20px_rgba(0,0,0,0.1)] p-4 sm:p-8 lg:p-12 overflow-hidden border border-gray-50">
          <div className="flex flex-col lg:flex-row items-center gap-6 sm:gap-8 lg:gap-16">
            {/* Van Image */}
            <div className="relative w-full lg:w-1/2 flex justify-center">
              <div className="relative w-full max-w-[300px] sm:max-w-[400px] aspect-4/3">
                <Image
                  src="/images/expart-car.png"
                  alt="Brightview Van"
                  width={500}
                  height={350}
                  className="object-contain w-full h-full"
                />
              </div>
            </div>

            {/* Satisfaction Text */}
            <div className="w-full lg:w-1/2 text-center lg:text-left">
              <h3 className="text-[#04A4C8] text-xl sm:text-2xl lg:text-[40px] font-bold font-montserrat mb-3 sm:mb-4 leading-tight">
                Customer <br className="hidden sm:block" />
                Satisfaction Is <br className="hidden sm:block" />
                #1 Priority
              </h3>
              <p className="text-xs sm:text-sm text-black font-montserrat font-normal mb-4 sm:mb-6 leading-relaxed">
                We are 100% committed to delivering you a tremendous service.
                Let us know if for any reason if you are unsatisfied with your
                window cleaning, and we will make it right!
              </p>

              <div className="text-[#04A4C8] font-semibold font-roboto text-base sm:text-lg lg:text-xl">
                Have Questions? Give us a <br className="hidden sm:block" />
                Call! 530-614-6798
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Exparts;
