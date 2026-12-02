import React from "react";
import Image from "next/image"
import Link from "next/link"

const GetStarted = () => {
  return (
    <section className="flex flex-col gap-6 lg:px-[128px] lg:items-center py-[32px] lg:flex-row lg:gap-[128px]">
        <div className="flex flex-col gap-6">
      <h1 className="text-[20px] lg:hidden lg:px-0 leading-[calc(20px*1.3)] px-4 tracking-[-4%] font-bold">
        READTY TO BUILD SOMETHING MEANINGFUL?
      </h1>
          <div className="w-full lg:w-fit py-2 lg:py-0 lg:bg-white/0 bg-[#F0F5F3]">
          <Image
          src={"/images/get-started-illustration.png"}
          height={2000}
          width={2000}
          alt="Hero Image"
          className="h-full lg:h-[437px] lg:w-full z-30 object-top object-cover"
        />
       
      </div>
      </div>
       <div className="flex flex-col gap-6">
        <h1 className="text-[24px] lg:block hidden lg:px-0 px-4 tracking-[-4%] font-bold">
        Ready to Build Something Meaningful?
      </h1>
          <div className="text-[14px] lg:text-[16px] lg:px-0 px-4 font-medium flex flex-col gap-3 w-[90%] lg:w-[70%] text-body-text leading-[18.2px]">
        <p>
       Technology creates possibilities. Let's turn those possibilities into real impact.

        </p>
<p>
Whether you're looking for practical digital solutions or opportunities to learn, build, and grow, Elite Hub is here to help you take the next step
</p>
<p>
Let's build the future together.
</p>
      </div>
      <div className="lg:px-0 px-4 pt-5">
      <Link href="https://forms.gle/ZDRLFgbtcfrXy9kL8" target="_target" className="w-fit transition-all ease-in duration-300 hover:opacity-80 px-[64px] lg:px-[72px] py-[12px] cursor-pointer text-white text-[16px] font-medium tracking-[-4%] bg-complementary rounded-[16px]">
        Get Started
      </Link>
      </div>
      </div>
    </section>
  );
};

export default GetStarted;
