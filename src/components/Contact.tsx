import Image from "next/image";
import React from "react";

const Contact: React.FC = () => {
  return (
    <div className="w-full bg-white relative ">
      <div className="absolute top-0 left-0 w-full z-0">
        <Image
          src="/images/shapes/blue-triangle.png"
          alt="background shape"
          width={1920}
          height={576}
          className="w-full object-cover h-[150px] sm:h-[200px] md:h-[250px] lg:h-auto"
        />
      </div>

      <div className="relative z-10 w-full pt-16 sm:pt-20 md:pt-28 lg:pt-26">
        <div className="container-box bg-white rounded-[20px] sm:rounded-[40px] py-6 sm:py-10 shadow-lg sm:shadow-none">
          <h2 className="text-2xl sm:text-3xl lg:text-[40px] xl:px-5 font-black pb-4 sm:pb-8 text-primary-light leading-tight sm:leading-[50px] font-montserrat">
            Get Your FAST and FREE <br className="hidden sm:block" />
            Estimate
          </h2>

          <div className="flex flex-col px-2 sm:px-5 lg:flex-row gap-6 sm:gap-10 lg:gap-16">
            <div className="flex-1">
              <form className="space-y-3 sm:space-y-4" action="">
                <div className="flex flex-col sm:flex-row gap-4">
                  <input
                    className="contact-input-field w-full"
                    type="text"
                    placeholder="Full Name"
                  />
                  <input
                    className="contact-input-field w-full"
                    type="text"
                    placeholder="Full Service Address (Including Unit #)"
                  />
                </div>
                <div className="flex flex-col sm:flex-row gap-4">
                  <input
                    className="contact-input-field w-full"
                    type="text"
                    placeholder="Phone"
                  />
                  <input
                    className="contact-input-field w-full"
                    type="text"
                    placeholder="Email"
                  />
                </div>
                <div>
                  <textarea
                    className="contact-textarea-field w-full h-[120px] resize-none"
                    placeholder="How can we help you?"
                    name="message"
                  ></textarea>
                </div>

                <div className="space-y-3 sm:space-y-4 pt-3 sm:pt-4">
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      id="sms-consent"
                      className="mt-0.5 sm:mt-1 w-4 h-4 shrink-0 border border-secondary-text"
                    />
                    <label
                      htmlFor="sms-consent"
                      className="text-xs sm:text-sm lg:text-base text-secondary-text font-montserrat font-medium leading-snug"
                    >
                      It is OK to communicate with me via SMS text message{" "}
                      <span className="text-green-500">✅</span>
                    </label>
                  </div>
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      id="privacy-consent"
                      className="mt-0.5 sm:mt-1 w-4 h-4 shrink-0 border border-secondary-text"
                    />
                    <label
                      htmlFor="privacy-consent"
                      className="text-[11px] sm:text-xs lg:text-sm text-secondary-text font-montserrat leading-relaxed font-medium"
                    >
                      (By providing your mobile number, you agree to receive SMS
                      messages from Brightview Window Cleaners related to
                      communications, appointment reminders, service updates,
                      promotional offers, customer support follow-ups, and
                      registration/payment links. Message frequency may vary,
                      but you can expect approximately 2-4 messages per month.
                      Message and data rates may apply. See our Privacy Policy
                      for more info. Reply STOP to unsubscribe, HELP for help.).
                    </label>
                  </div>
                </div>

                <div className="pt-4 sm:pt-6">
                  <button className="bg-white font-montserrat border-2 text-base sm:text-lg lg:text-2xl text-primary-light border-primary-light hover:bg-primary-light hover:text-white transition-colors py-2 sm:py-2.5 px-10 sm:px-14 rounded-full font-medium uppercase tracking-wide cursor-pointer">
                    SEND
                  </button>
                </div>
              </form>
            </div>

            <div className="lg:w-[280px] flex flex-col items-center lg:items-start">
              <div className="relative xl:pt-16">
                <Image
                  src="/images/contact-us-hero.png"
                  alt="Window Cleaner"
                  width={280}
                  height={280}
                  className="rounded-lg object-cover"
                />
                <p className="text-[10px] text-center mt-1 font-roboto italic font-normal text-secondary-text uppercase">
                  BRIGHTVIEW WINDOW CLEANERS
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
