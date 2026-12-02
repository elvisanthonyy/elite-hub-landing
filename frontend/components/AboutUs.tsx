import React from "react";

const AboutUs = () => {
  return (
    <section className="px-4 lg:px-[120px] flex flex-col bg-[#5D80A2] gap-5 py-[32px]">
      {/*<h1 className="text-[20px] text-[#f3f3f3] tracking-[-4%] font-semibold">
        ABOUT US
      </h1>*/}

       <div className="text-[14px] font-medium flex flex-col gap-3 w-full text-[#EDEDEC] leading-[18.2px]">
        <p>
Learn. Build. Grow.

Elite Hub is a web development learning hub dedicated to equipping individuals with practical skills and industry-relevant knowledge to become confident web developers.

        </p>
<p>
Through hands-on training, students gain experience by working on real-world projects, including commercial websites designed to meet actual business needs. This bridges the gap between learning and professional practice, helping students build the confidence and experience needed to thrive in the tech industry.
</p>
<p>
Beyond education, we deliver quality websites and digital solutions that help businesses establish their online presence and grow.
</p>
      </div>
    </section>
  );
};

export default AboutUs;
