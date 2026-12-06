"use client"
import React from "react";
import Link from "next/link"
import Image from "next/image"


const JoinAsIntern = () => {
  const isRegistrationOn = false;
  const title = isRegistrationOn ? "LEARN WEB DEVELOPMENT" : "REGISTRATION CURRENTLY CLOSED"
  return (
    <section id="register" className="px-4 md:px-10 md:flex-row lg:items-center lg:relative bg-[#F0F5F3] dark:bg-[#404040] flex lg:px-[120px] gap-6 flex-col lg:gap-[128px] py-[32px]">
      <div className="flex flex-col gap-6">
      <h1 className="text-[24px] leading-[calc(20px*1.3)] max-w-85 md:hidden tracking-[-4%] font-bold">
        REGISTER FOR OUR WEB DEVELOPMENT CLASS
      </h1>
      <div className="w-full ">
          <Image
          src={isRegistrationOn ? "/images/register-illustrationn.png" : "/images/class-not-available.png"}
          height={2000}
          width={2000}
          alt="Hero Image"
          draggable={false} 
          className="h-full md:w-[500px] lg:w-[637px] z-30 object-top object-cover"
        />
       
      </div>
      </div>
      <div className="flex flex-col gap-5 md:w-[70%]">
        <h1 className="text-[24px] w-85 hidden md:flex tracking-[-4%] font-bold">
        {title}
      </h1>
      {isRegistrationOn ? (      <div className="text-[14px] border-t-1 lg:border-0 border-[#d8d8d8] pt-4 lg:text-[16px] font-medium flex flex-col gap-3 w-[90%] full text-body-text leading-[18.2px]">
        
        <p>
        Take your first step into tech with our four-month Web Development Programme. 
        </p>
<p>
Learn how to build modern, responsive and interactive websites, starting with HTML and CSS, progressing through JavaScript, and advancing to React.
</p>
<p>
With practical lessons, guided tutorials and hands-on projects, you'll develop the skills and confidence to turn your ideas into functional web applications.
</p>
      </div>) : (      <div className="text-[14px] border-t-1 lg:border-0 border-[#d8d8d8] pt-4 lg:text-[16px] font-medium flex flex-col gap-3 w-[90%] full text-body-text leading-[18.2px]">
        
        <p>
       We're not accepting registrations at the moment.


        </p>
<p>
Our next learning opportunity is on its way! Stay connected and be the first to know when registration opens again.
</p>
<p>
Keep learning. Keep building. Your journey starts soon!
</p>
      </div>)}

      {isRegistrationOn && (  <Link className="px-[64px] flex items-center mt-5 hover lg:px-[72px] w-fit py-[12px] rounded-[16px] text-[16px] transition-all ease-in duration-300 hover:opacity-80 font-medium bg-complementary text-white flex items-center justify-center" href="/">
        Register Now
      </Link>)}
    
      </div>
    </section>
  );
};

export default JoinAsIntern;
