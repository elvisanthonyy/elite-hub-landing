"use client";
import Image from "next/image";

const Hero = () => {
  return (
    <section className="w-full flex md:flex-row md:justify-start lg:px-[120px] items-center justify-end relative h-[calc(100dvh-54px)] flex-col bg-[url('/images/strokes-dark.png')] md:gap-[64px] lg:bg-[url('/images/strokes-desktop-dark.png')] md:justify-center lg:dark:bg-[url('/images/strokes-desktop-light.png')] dark:bg-[url('/images/strokes-light.png')] bg-cover bg-bottom">
      <div className="w-full md:w-[50%] text-[#fff] flex flex-col justify-center lg:items-start [-2%] px-5 lg:px-0">
        <div className="flex h-[90px] leading-[52px] md:leading-[100px] flex-col justify-center text-text text-[52px] md:text-[140px]">
          <h1 className="font-caacupe">
            WELCOME TO<br />
            <span className="text-[64px] md:text-[140px] h-fit text-primary dark:text-[#669985] font-caacupe">
              ELITE HUB
            </span>
          </h1>
       
        </div>
      </div>
      <div className="relative w-full md:shrink-0 md:aspect-square md:rounded-full md:w-auto md:h-[75dvh] overflow-hidden h-[calc(100%-164px)] flex">
       <Image
          src={"/images/hero-imagee.png"}
          height={2000}
          width={2000}
          alt="Hero Image"
          className="h-full md:-bottom-0 md:translate-x-[35%] md:h-auto md:absolute z-30 md:right-[50%] object-top object-cover"
        />
       
        <div className="w-full md:aspect-square md:bottom-0 -bottom-22 absolute md:h-full h-full justify-center flex">
          <div className="h-[110%] shrink-0 overflow-hidden relative aspect-square rounded-full bg-[#83AF9F]">
             <Image
          src={"/images/light-grain.png"}
          height={2000}
          width={2000}
          alt="Hero Image"
          draggable={false}
          className="h-[200%] opacity-20 top-0 absolute object-top object-cover"
        />
          </div>
        </div>
        
      </div>
    </section>
  );
};

export default Hero;
