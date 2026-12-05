import Icon from "./Icon";
import Link from "next/link";

export interface SocialLink {
  id: number;
  label: string;
  iconUrl: string;
  link: string;
}

interface ChildProps {
  socialLinks: SocialLink[];
}

const footerLinks = ["Home", "Register", "About Us"]

const Footer = ({ socialLinks }: ChildProps) => {
  return (
    <footer className="bg-[#262626] lg:gap-[128px] dark:bg-[#404040] lg:flex-row lg:px-[128px] gap-6 flex flex-col mt-20 w-full p-8">
      <div className="gap-3 flex flex-col">
      <h1 className="text-[24px] font-caacupe font-semibold text-white">Elite Hub</h1>
      <div className="flex text-[14px] font-medium flex-col text-[#E4E4E4] gap-[6px]">
        {footerLinks.map((link, index) => (
          <Link className="hover:scale-y-120 dark:text-[#dedede] hover:text-white transition-all ease-in duration-500" key={index} href={link=== "Home" ? "/" : `#${link.toLowerCase().replaceAll(" ", "-")}`}>
            {link}
          </Link>
        ))}
      </div>
      </div>
      <div className="gap-3 lg:h-full justify-between flex flex-col">
      <section className="flex flex-col gap-4">
        <h2 className="text-[16px] font-semibold text-white">Stay connected</h2>
        <p className="text-[#919191] dark:text-[#dedede] text-[14px]">info.elitehubglobal@gmail.com</p>
        <div className="flex gap-4">
          {socialLinks.map((link) => (
            <Link
              className="bg-[#4D4D4D] hover:opacity-70 transition-all ease-in duration-500 dark:bg-background h-[36px] aspect-square flex items-center justify-center rounded-[16px]"
              key={link.id.toString()}
              href={link.link}
              target="_blank"
            >
              <Icon size={20} iconUrl={link.iconUrl} label="label" />
            </Link>
          ))}
        </div>
      </section>
      <p className="text-[#919191] dark:text-[#dedede] text-[14px]">&copy; Elite Hub 2026. All rights reserved</p>
      </div>
    </footer>
  );
};

export default Footer;
