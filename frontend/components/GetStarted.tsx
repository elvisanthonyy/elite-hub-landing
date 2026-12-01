import React from "react";
import Image from "next/image"

const GetStarted = () => {
  return (
    <section className="px-4 lg:px-[120px] flex flex-col gap-5 py-[32px]">
      <h1 className="text-[24px] tracking-[-4%] font-semibold">
        Ready to Build Something Meaningful?
      </h1>
          <div className="w-full">
          <Image
          src={"/images/register-illustration.png"}
          height={2000}
          width={2000}
          alt="Hero Image"
          className="h-full z-30 object-top object-cover"
        />
       
      </div>
          <div className="text-[14px] font-medium flex flex-col gap-3 w-[90%] lg:w-[40%] text-body-text leading-[18.2px]">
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
      <button className="w-fit px-[32px] h-11 cursor-pointer text-white text-[16px] font-medium tracking-[-4%] bg-complementary rounded-[16px]">
        Get Started
      </button>
    </section>
  );
};

export default GetStarted;
