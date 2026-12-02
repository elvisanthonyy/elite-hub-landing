import React from "react";
import Image from "next/image"

const GetStarted = () => {
  return (
    <section className="flex flex-col py-[32px] gap-5">
      <h1 className="text-[24px] lg:px-[120px] px-4 tracking-[-4%] font-semibold">
        Ready to Build Something Meaningful?
      </h1>
          <div className="w-full bg-[#F0F5F3]">
          <Image
          src={"/images/get-started-illustration.png"}
          height={2000}
          width={2000}
          alt="Hero Image"
          className="h-full z-30 object-top object-cover"
        />
       
      </div>
          <div className="text-[14px] lg:px-[120px] px-4 font-medium flex flex-col gap-3 w-[90%] lg:w-[40%] text-body-text leading-[18.2px]">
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
      <div className="lg:px-[120px] px-4 pt-5">
      <button className="w-fit px-[32px] lg:px-[64px] py-[16px] cursor-pointer text-white text-[16px] font-medium tracking-[-4%] bg-complementary rounded-[16px]">
        Get Started
      </button>
      </div>
    </section>
  );
};

export default GetStarted;
