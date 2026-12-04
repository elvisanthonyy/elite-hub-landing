import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import WhatWeDo from "@/components/WhatWeDo";
import OurWork from "@/components/OurWork";
import JoinAsIntern from "@/components/JoinAsIntern";
import { getSocialLinks, getProjects } from "@/libs/api-requests";
import { SocialLink } from "@/components/Footer";
import { Project } from "@/components/OurWork";
import Show from "@/components/Show";
import AboutUs from "@/components/AboutUs";
import GetStarted from "@/components/GetStarted";
import WhyUs from "@/components/WhyUs";

export default async function Home() {
  const socialLinks: SocialLink[] = await getSocialLinks();
  const projects: Project[] = await getProjects();
  console.log("Social Links:", socialLinks);

  return (
    <div className="flex pt-16 flex-col flex-1">
      <Nav />
      <Hero />
      <Show>
        <AboutUs />
      </Show>
      <Show>
        <WhatWeDo />
      </Show>
      <Show>
        <JoinAsIntern />
      </Show>
      {/* <Show>
        <OurWork projects={projects} />
      </Show>
      */}
     
      <Show>
        <WhyUs />
      </Show>
      <Show>
        <GetStarted />
      </Show>
      <Footer socialLinks={socialLinks} />
    </div>
  );
}
