"use client";
import Image from "next/image";

const Hero = () => {
  return (
    <section className="w-full flex md:flex-row md:justify-start lg:px-[120px] items-center justify-end relative min-h-dvh lg:min-h-[50dvh] h-fit flex-col bg-[url('/images/strokes-dark.png')] lg:bg-[url('/images/strokes-desktop-dark.png')] lg:dark:bg-[url('/images/strokes-desktop-light.png')] dark:bg-[url('/images/strokes-light.png')] bg-cover bg-bottom">
      <div className="w-full md:w-fit text-[#fff] flex flex-col justify-center lg:items-start [-2%] px-5 lg:px-0">
        <div className="flex h-fit leading-[52px] flex-col justify-center text-text text-[52px]">
          <h1 className="font-caacupe">
            WELCOME TO<br />
            <span className="text-[64px] h-fit text-primary dark:text-[#669985] font-caacupe">
              ELITE HUB
            </span>
          </h1>
       
        </div>
      </div>
      <div className=" relative w-full overflow-hidden h-[80dvh] flex">
       <Image
          src={"/images/hero-image.png"}
          height={2000}
          width={2000}
          alt="Hero Image"
          className="h-full z-30 object-top object-cover"
        />
       
        <div className="w-full -bottom-20 absolute h-[90%] justify-center flex">
          <div className="h-full shrink-0 overflow-hidden relative aspect-square rounded-full bg-[#83AF9F]">
             <Image
          src={"/images/light-grain.png"}
          height={2000}
          width={2000}
          alt="Hero Image"
          className="h-[200%] opacity-20 top-0 absolute object-top object-cover"
        />
          </div>
        </div>
        
      </div>
    </section>
  );
};

export default Hero;
