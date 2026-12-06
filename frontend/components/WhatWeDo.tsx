import WhatWeDoCard from "./WhatWeDoCard";

const whatWeDoCards = [
    {
    title: "learning & development",
    description:
      "We offer practical web development classes where students learn to build real-world websites through hands-on projects and guided training.",
    color: "#f2f4d6",
    iconColor: "#669985",
    textColor: "#373737",
    iconUrl: "/icons/learning-development.svg",
  },
   {
    title: "growth & opportunities",
    description:
      "Creating opportunities for people to collaborate, develop ideas, and build meaningful careers in tech.",
    color: "#669985",
    iconColor: "#F9F9F9",
    textColor: "#EFEFEF",
    iconUrl: "/icons/growth-opportunities.svg",
  },
  {
    title: "digital solutions",
    description:
      "We build simple, fast, and scalable digital products that solve real-world problems.",
    color: "#7D99B5",
    iconColor: "#F9F9F9",
    textColor: "#EFEFEF",
    iconUrl: "/icons/digital-solutions.svg",
  },

 
];

const WhatWeDo = () => {
  return (
    <section className="px-4 md:px-10 lg:px-[120px] flex flex-col gap-5 py-[32px]">
      <h1 className="text-[24px] max-w-85 tracking-[-4%] font-bold">
        WHAT DO WE DO?
      </h1>
      <div className="w-full md:flex-row flex flex-col gap-5">
        {whatWeDoCards.map((card, index) => (
          <WhatWeDoCard index={index} card={card} key={index} />
        ))}
      </div>
    </section>
  );
};

export default WhatWeDo;
