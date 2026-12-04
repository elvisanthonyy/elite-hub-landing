"use client"
import React from "react";
import Image from "next/image"
import Link from "next/link"
import {useState} from "react"

const GetStarted = () => {
  const [clicked, setClicked] = useState(false)
  return (
    <section id="contact-us" className="flex md:px-10 flex-col gap-6 lg:px-[128px] md:items-center py-[32px] md:flex-row md:px-4 lg:gap-[128px]">
        <div className="flex flex-col gap-6">
      <h1 className="text-[24px] w-85 md:hidden md:px-0 leading-[calc(20px*1.3)] px-4 tracking-[-4%] font-bold">
        READY TO BUILD SOMETHING MEANINGFUL?
      </h1>
          <div className="w-full md:bg-red-400/0 shrink-0 md:w-fit py-2 lg:py-0  bg-[#F0F5F3]">
          <Image
          src={"/images/get-started-illustration.png"}
          height={2000}
          width={2000}
          draggable={false} 
          alt="Hero Image"
          className="h-full shrink-0 md:w-[500px] lg:w-[637px] z-30 object-top"
        />
       
      </div>
      </div>
       <div className="flex flex-col gap-6 md:w-[70%]">
        <h1 className="text-[24px] md:block hidden md:px-0 px-4 tracking-[-4%] font-bold">
        Ready to Build Something Meaningful?
      </h1>
          <div className="text-[14px] md:text-[16px] md:px-0 px-4 font-medium flex flex-col gap-3 w-full text-body-text leading-[18.2px]">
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
      <div className="md:px-0 px-4 pt-5">
      <a href={`mailto:info.elitehubglobal@gmail.com?subject=${encodeURIComponent("Website Development Inquiry")}&body=${encodeURIComponent("Hello, I would like to")}`} target="_target" className={`w-fit transition-all ease-in duration-300 hover:opacity-80 px-[64px] lg:px-[72px] py-[12px] cursor-pointer ${clicked ? "opacity-50" : "opacity-100"} text-white text-[16px] font-medium tracking-[-4%] bg-complementary rounded-[16px]`}>
        Contact Us
      </a>
      </div>
      </div>
    </section>
  );
};

export default GetStarted;
