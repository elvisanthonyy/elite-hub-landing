"use client"
import React from "react";
import Image from "next/image";
import {useState, useEffect, useRef} from "react"

interface WhatWeDoCardProps {
  title: string;
  description: string;
  color: string;
  iconColor: string;
  textColor: string;
  iconUrl: string;
}

interface ChildProps {
  card: WhatWeDoCardProps;
  index: number;
}

const WhatWeDoCard = ({ card, index }: ChildProps) => {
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
      } else {
        setIsReached("none");
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const cardTop = 32 * (index + 1) + 64;
  return (
    <div
      style={{ backgroundColor: card?.color, top: cardTop }}
      ref={elementRef}
      className={`shadow-[0px_0px_20px_8px_rgba(0,0,0,0.05)] mx-auto flex flex-col md:top-0 md:static transition-all ease-in-out duration-1000 ${isReached === "full" && index < 2 && "w-[93%]"} ${isReached === "half" && index < 2 && "w-[95%]"} gap-[32px] ${card.title === "learning & development" ? "borde border-[#d8d8d8]" : ""} border-background p-3 sticky md:w-full rounded-[32px] h-[207px]`}
    >
      <div
        className="w-[45px] flex aspect-square rounded-full"
        style={{ backgroundColor: card?.iconColor }}
      >
        <Image
          height={24}
          width={24}
          src={card?.iconUrl}
          alt="icon"
          draggable={false} 
          className="m-auto"

        />
      </div>

      <div className="flex flex-col gap-2">
        <h2
          style={{ color: card?.textColor }}
          className="text-[16px] tracking-[-4%] font-semibold"
        >
          {card.title.toUpperCase()}
        </h2>
        <p
          style={{ color: card?.textColor }}
          className="text-[14px] leading-[18.2px] text-body-text"
        >
          {card.description}
        </p>
      </div>
    </div>
  );
};

export default WhatWeDoCard;
