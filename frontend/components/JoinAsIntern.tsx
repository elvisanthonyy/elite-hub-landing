import React from "react";
import Link from "next/link"
import Image from "next/image"

const JoinAsIntern = () => {
  return (
    <section id="register" className="px-4 lg:flex-row lg:items-center lg:relative bg-[#F0F5F3] dark:bg-[#404040] flex lg:px-[120px] gap-6 flex-col lg:gap-[120px] py-[32px]">
      <div className="flex flex-col gap-6">
      <h1 className="text-[20px] lg:hidden tracking-[-4%] font-bold">
        LEARN WE DEVELOPMENT
      </h1>
      <div className="w-full lg:w-[437px]">
          <Image
          src={"/images/register-illustrationn.png"}
          height={2000}
          width={2000}
          alt="Hero Image"
          className="h-full z-30 object-top object-cover"
        />
       
      </div>
      </div>
      <div className="flex flex-col gap-5">
        <h1 className="text-[20px] hidden lg:flex tracking-[-4%] font-bold">
        LEARN WE DEVELOPMENT
      </h1>
      <div className="text-[14px] border-t-1 lg:border-0 border-[#d8d8d8] pt-4 lg:text-[16px] font-medium flex flex-col gap-3 w-[90%] lg:w-[60%] text-body-text leading-[18.2px]">
        <p>
        Take your first step into tech with our four-month Web Development Programme. 
        </p>
<p>
Learn how to build modern, responsive and interactive websites, starting with HTML and CSS, progressing through JavaScript, and advancing to React.
</p>
<p>
With practical lessons, guided tutorials and hands-on projects, you'll develop the skills and confidence to turn your ideas into functional web applications.
</p>
      </div>
      <Link className="px-[64px] flex items-center mt-5 hover lg:px-[72px] w-fit py-[12px] rounded-[16px] text-[16px] transition-all ease-in duration-300 hover:opacity-80 font-medium bg-complementary text-white flex items-center justify-center" href="/">
        Register Now
      </Link>
      </div>
    </section>
  );
};

export default JoinAsIntern;
