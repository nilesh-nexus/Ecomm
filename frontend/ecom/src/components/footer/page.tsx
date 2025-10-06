"use client";
import { useState } from "react";
import LogoComponent from "../logo/page";
import Link from "next/link";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { AiOutlineMinus, AiOutlinePlus } from "react-icons/ai";

const sections = [
  {
    title: "Company",
    links: [
      { name: "About Us", href: "/about" },
      { name: "Careers", href: "/careers" },
      { name: "Blog", href: "/blog" },
    ],
  },
  {
    title: "Support",
    links: [
      { name: "Contact Us", href: "/contact" },
      { name: "FAQs", href: "/faq" },
      { name: "Help Center", href: "/help" },
    ],
  },
  {
    title: "Legal",
    links: [
      { name: "Terms of Service", href: "/terms" },
      { name: "Privacy Policy", href: "/privacy" },
      { name: "Cookie Policy", href: "/cookies" },
    ],
  },
];

const Footer = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <footer className="bg-teal-800 text-white py-6">
      <div className="max-w-screen-xl mx-auto px-4 space-y-6 md:space-y-0 md:grid md:grid-cols-5 md:gap-8">
 
        <div className="md:col-span-2">
          <LogoComponent />
          <p className="text-sm leading-relaxed mt-2">
            Crafting digital commerce experiences with performance and precision.
          </p>
          <div className="flex gap-4 mt-4">
            <a href="#" className="hover:text-gray-300"><FaFacebookF /></a>
            <a href="#" className="hover:text-gray-300"><FaTwitter /></a>
            <a href="#" className="hover:text-gray-300"><FaInstagram /></a>
            <a href="#" className="hover:text-gray-300"><FaLinkedinIn /></a>
          </div>
        </div>

        {sections.map((section, index) => (
          <div key={index}>

            <div
              className="flex justify-between items-center cursor-pointer md:cursor-default"
              onClick={() => toggleAccordion(index)}
            >
              <h3 className="text-lg font-semibold mb-2 md:mb-3">{section.title}</h3>
              <span className="md:hidden">
                {openIndex === index ? <AiOutlineMinus /> : <AiOutlinePlus />}
              </span>
            </div>


            <ul
              className={`space-y-2 text-sm md:block ${
                openIndex === index ? "block" : "hidden"
              } md:!block`}
            >
              {section.links.map((link, i) => (
                <li key={i}>
                  <Link href={link.href} className="hover:underline block">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-10 text-center text-xs text-gray-300">
        © {new Date().getFullYear()} YourCompany. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
