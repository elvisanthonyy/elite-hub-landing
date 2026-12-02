import React from "react";
import Link from "next/link"
import Image from "next/image"

const JoinAsIntern = () => {
  return (
    <section className="px-4 bg-[#F0F5F3] dark:bg-[#404040] flex lg:px-[120px] flex-col gap-5 py-[32px]">
      <h1 className="text-[20px] tracking-[-4%] font-semibold">
        LEARN WE DEVELOPMENT
      </h1>
      <div className="w-full">
          <Image
          src={"/images/register-illustrationn.png"}
          height={2000}
          width={2000}
          alt="Hero Image"
          className="h-full z-30 object-top object-cover"
        />
       
      </div>
      <div className="text-[14px] font-medium flex flex-col gap-3 w-[90%] lg:w-[40%] text-body-text leading-[18.2px]">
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
      <Link className="px-[32px] hover lg:px-[64px] w-fit py-[16px] rounded-[16px] text-[16px] transition-all ease-in duration-300 hover:opacity-80 font-medium bg-complementary text-white flex items-center justify-center" href="/">Register Now</Link>
    </section>
  );
};

export default JoinAsIntern;
