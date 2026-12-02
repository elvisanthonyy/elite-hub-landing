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

const footerLinks = ["Home", "Register", "Work", "About Us"]

const Footer = ({ socialLinks }: ChildProps) => {
  return (
    <footer className="bg-[#262626] lg:px-[128px] gap-3 flex flex-col mt-20 w-full p-8 min-h-[300px]">
      <h1 className="text-[24px] font-caacupe font-semibold text-[#CFCFCF]">Elite Hub</h1>
      <div className="flex text-[14px] flex-col text-[#919191] gap-[6px]">
        {footerLinks.map((link, index) => (
          <Link key={index} href={`#${link}`} target="_blank">
            {link}
          </Link>
        ))}
      </div>
      <section className="flex flex-col gap-4">
        <h2 className="text-[16px] text-[#cfcfcf]">Stay connected</h2>
        <div className="flex gap-4">
          {socialLinks.map((link) => (
            <Link
              className="bg-[#4D4D4D] h-[36px] aspect-square flex items-center justify-center rounded-[16px]"
              key={link.id.toString()}
              href={link.link}
              target="_blank"
            >
              <Icon size={20} iconUrl={link.iconUrl} label="label" />
            </Link>
          ))}
        </div>
      </section>
      <p className="text-[#919191] text-[14px]">&copy; Elite Hub 2026. All rights reserved</p>
    </footer>
  );
};

export default Footer;
