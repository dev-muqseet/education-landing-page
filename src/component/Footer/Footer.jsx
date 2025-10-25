import React from "react";

import { FaInstagram } from "react-icons/fa6";
import { LiaYoutube } from "react-icons/lia";
import { FiGithub } from "react-icons/fi";
import { RiTwitterLine } from "react-icons/ri";


function Footer() {
  return (
    <footer className="bg-black text-white py-6 p-5 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:justify-between gap-8 mt-10">

        {/* <!-- EDUX Section --> */}
        <div className="lg:max-w-sm">
          <h2 className="text-4xl font-bold">EDUX</h2>
          <p className="mt-2 text-sm text-[#a3a3a3]">
            The future of learning is here. Empower yourself with the skills for tomorrow, today. </p>
          {/* <!-- Social Icons --> */}
          <div className="flex space-x-4 mt-6 text-xl items-center text-[#525252] gap-2">
            {/* <!-- Replace with real icons --> */}
            <span className='hover:text-[#cfcaca]'><RiTwitterLine /></span>
            <span className='hover:text-[#cfcaca]'><FiGithub /></span>
            <span className='hover:text-[#cfcaca]'><FaInstagram /></span>
            <span className='hover:text-[#cfcaca]'><LiaYoutube /></span>
          </div>
        </div>

        {/* <!-- Links Section (Solutions to Legal) --> */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-8 flex-1">

          {/* <!-- Solutions --> */}
          <div>
            <h3 className="font-semibold mb-6">Solutions</h3>
            <ul className="space-y-5 text-sm text-[#a3a3a3]">
              <li>
                <a href="" className='hover:text-white transition-transform ease-in-out'>For Individuals</a>
              </li>

              <li>
                <a href="" className='hover:text-white transition-transform ease-in-out'>For Business</a>
              </li>

              <li>
                <a href="" className='hover:text-white transition-transform ease-in-out'>For Government</a>
              </li>

              <li>
                <a href="" className='hover:text-white transition-transform ease-in-out'>Enterprise</a>
              </li>
            </ul>
          </div>

          {/* <!-- Support --> */}
          <div>
            <h3 className="font-semibold mb-6">Support</h3>
            <ul className="space-y-5 text-sm text-[#a3a3a3]">
              <li>
                <a href="" className='hover:text-white transition-transform ease-in-out'>Help Center</a>
              </li>

              <li>
                <a href="" className='hover:text-white transition-transform ease-in-out'>Documentation</a>
              </li>

              <li>
                <a href="" className='hover:text-white transition-transform ease-in-out'>Contact Us</a>
              </li>

              <li>
                <a href="" className='hover:text-white transition-transform ease-in-out'>Community</a>
              </li>
            </ul>


          </div>

          {/* <!-- Company --> */}
          <div>
            <h3 className="font-semibold mb-6">Company</h3>
            <ul className="space-y-5 text-sm text-[#a3a3a3]">
              <li>
                <a href="#" className='hover:text-white transition-transform ease-in-out'>About</a>
              </li>

              <li>
                <a href="#" className='hover:text-white transition-transform ease-in-out'>Blog</a>
              </li>

              <li>
                <a href="#" className='hover:text-white transition-transform ease-in-out'>Careers</a>
              </li>

              <li>
                <a href="#" className='hover:text-white transition-transform ease-in-out'>Press</a>
              </li>
            </ul>
          </div>

          {/* <!-- Legal --> */}
          <div>
            <h3 className="font-semibold mb-6">Legal</h3>
            <ul className="space-y-5 text-sm text-[#a3a3a3]">
              <li>
                <a href="#" className='hover:text-white transition-transform ease-in-out'>Privacy</a>
              </li>

              <li>
                <a href="#" className='hover:text-white transition-transform ease-in-out'>Terms</a>
              </li>

              <li>
                <a href="#" className='hover:text-white transition-transform ease-in-out'>Cookie Policy</a>
              </li>

              <li>
                <a href="#" className='hover:text-white transition-transform ease-in-out'>Licensing</a>
              </li>
            </ul>
          </div>

        </div>
      </div>


    </footer>
  );
}

export default Footer;
