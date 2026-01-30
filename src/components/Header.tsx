import Image from "next/image";
import React from "react";
import { FaPhoneAlt } from "react-icons/fa";

const Header: React.FC = () => {
  return (
    <header className="bg-white w-full">
      <div className="container-box py-3 sm:py-4 flex flex-row items-center justify-between gap-3 sm:gap-4">
        {/* Logo */}
        <div className="shrink-0">
          <Image
            src="/images/logos/brightview.png"
            alt="Brightview Logo"
            width={236}
            height={113}
            className="w-[180px] sm:w-[220px] lg:w-[200px] h-auto object-contain"
          />
        </div>
        {/* Phone */}
        <p className="font-montserrat flex items-center gap-2 sm:gap-4 font-bold text-primary text-sm sm:text-lg lg:text-2xl text-center lg:text-right leading-tight">
          <span>
            <FaPhoneAlt />
          </span>
          <span className="hidden xs:inline">CALL US ANYTIME 24/7</span>{" "}
          (530)-614-6798
        </p>
      </div>
    </header>
  );
};

export default Header;
