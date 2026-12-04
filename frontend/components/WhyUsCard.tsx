"use client"
import React from "react";
import Image from "next/image";
import Icon from "./Icon";
import {useState, useEffect, useRef} from "react"

interface WhatWeDoCardProps {
  title: string;
  color: string;
  iconColor: string;
  textColor: string;
  iconUrl: string;
}

interface ChildProps {
  card: WhatWeDoCardProps;
  index: number;
}
const WhyUsCard = ({ card, index }: ChildProps) => {
  console.log(`${index} ${card.title}`);
  const cardTop = 32 * (index + 1) + 64;
  const elementRef = useRef<HTMLDivElement>(null);
  const [isReached, setIsReached] = useState("none");
  const [okay, setOkay] = useState(0)
    
  useEffect(() => {
    const handleScroll = () => {
      if (!elementRef.current) return;

      const top = elementRef.current.getBoundingClientRect().top;

      if (top <= 96) {
        setIsReached("full");
        setOkay(top)
      } else if (top <= 96 + 32)  {
        setIsReached("half");
      } else if (top <= 96 + 64)  {
        setIsReached("quarter");
      } else {
        setIsReached("none");
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div
      style={{ top: cardTop }}
      ref={elementRef}
      className={`bg-[#7D99B5] mx-auto shadow-[0px_0px_20px_8px_rgba(0,0,0,0.05)] dark:bg-[#414141] ${isReached === "full" && index < 3 && "w-[90%]"} ${isReached === "half" && index < 3 && "w-[93%]"} ${isReached === "quarter" && index < 3 && "w-[95%]"} dark:border-background border-[#fff] flex md:top-0 md:static gap-5 p-3 sticky md:flex-col items-center md:w-full justify-center rounded-[36px] h-[207px]`}
    >{isReached}
      <div
        className="w-[45px] flex items-center justify-center aspect-square rounded-full"
        style={{ backgroundColor: "white" }}
      >
        
        <Icon size={24} iconUrl={card.iconUrl} label={card.title} />
        {/*  <Image
          height={24}
          width={24}
          src={card?.iconUrl}
          alt="icon"
          className="m-auto"
        /> */}
      </div>

      <div className="flex flex-col gap-2">
        <h2 className="text-[18px] text-white tracking-[-4%] font-semibold">
          {card.title}
        </h2>
      </div>
    </div>
  );
};

export default WhyUsCard;
