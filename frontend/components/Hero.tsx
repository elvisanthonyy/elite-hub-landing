"use client";
import Image from "next/image";

const Hero = () => {
  return (
    <section className="w-full overflow-hidden flex md:flex-row lg:px-[120px] items-center justify-end relative xl:h-[calc(100dvh-54px)]  md:h-[calc(70dvh-54px)] md:px-10 h-[calc(100dvh-54px)] flex-col bg-[url('/images/strokes-dark.png')] md:gap-[32px] lg:gap-[64px] md:bg-[url('/images/strokes-desktop-dark.png')] md:justify-start bg-cover bg-bottom">
      <div className="w-full md:order-2 imageAnimationWelcome md:w-fit text-[#fff] flex flex-col justify-center md:text-end lg:items-start [-2%] md:px-0 px-5 lg:px-0">
        <div className="flex h-[90px] md:leading-[80px] leading-[60px] xl:leading-[100px] flex-col justify-center text-text text-[68px] md:text-[80px] lg:text-[80px] xl:text-[90px]">
          <h1 className="font-caacupe">
            WELCOME TO<br />
            <span className="text-[66px] md:text-[80px] lg:text-[90px] xl:text-[115px] h-fit text-primary dark:text-[#669985] font-caacupe">
              ELITE HUB
            </span>
          </h1>
       
        </div>
      </div>
      <div className="relative md:order-1 w-[200%] md:shrink-0 md:aspect-square md:rounded-full md:w-auto md:h-[50dvh] xl:h-[75dvh] overflow-hidden h-[calc(100%-164px)] flex">
       <Image
          src={"/images/hero-imagee.png"}
          height={2000}
          width={2000}
          draggable={false} 
          alt="Hero Image"
          className="h-full imageAnimation animate-pulse md:-bottom-0 md:translate-x-[35%] md:h-auto md:absolute z-30 md:right-[50%] object-bottom object-contain"
        />
       
        <div className="w-full md:aspect-square imageAnimationBall md:bottom-0 -bottom-22 absolute md:h-full h-full justify-center flex">
          <div className="h-[140%] md:h-full shrink-0 overflow-hidden relative aspect-square rounded-full bg-[#83AF9F]">
             <Image
          src={"/images/light-grain.png"}
          height={2000}
          width={2000}
          draggable={false} 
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
