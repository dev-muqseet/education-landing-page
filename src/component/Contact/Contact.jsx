import React, { useState } from "react";
import { FaAngleDown } from "react-icons/fa";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

import emailjs from '@emailjs/browser';

function Contact() {
  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_f46whwd",   // <- yaha apna Service ID paste karo
        "template_od9ophq",  // <- yaha apna Template ID paste karo
        e.target,
        "4U0kNqwnqFB2R5RY4"    // <- yaha apna Public Key paste karo
      )
      .then(
        (result) => {
          console.log("Email sent successfully:", result.text);
          alert("Message sent successfully!");
        },
        (error) => {
          console.log("Error sending email:", error.text);
          alert("Something went wrong.");
        }
      );

    e.target.reset();
  };

  const faqs = [
    {
      q: "Do you provide job assistance or placement support?",
      a: "Yes, we have career guidance, resume reviews, and placement assistance programs for select advanced courses.",
    },
    {
      q: "Are your courses updated regularly?",
      a: "Absolutely — all our courses are regularly updated to match the latest industry tools and technologies.",
    },
    {
      q: "Backend & Real-Time Magic?",
      a: "Backend server-side logic aur database management ke liye hota hai. Real-time features jaise chat applications me instant data updates provide karta hai.",
    },
    {
      q: "Will I get a certificate after completing a course?",
      a: "Yes! You will receive a verified digital certificate once you successfully complete the course and assignments.",
    },
    {
      q: "How can I enroll in a course?",
      a: "Yes, lifetime access is provided for all self-paced courses, so you can revisit the content anytime.",
    },
  ];

  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (i) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <div className="bg-black text-white pt-1 p-1" id="contact">
      <div className="from border-t-1 border-neutral-700 max-w-7xl mx-auto mt-30">
        <div className="text-center mt-25 p-2">
          <h1 className='text-5xl font-bold'>Get in touch</h1>
          <p className='max-w-210 m-auto mt-7 text-[#a3a3a3] text-[19px] lg:text-2xl'>We'd love to hear from you. Whether you have a question about our courses, partnerships, or anything else, our team is ready to answer all your questions.</p>
        </div>



        {/* Grid container */}


        <div className="grid grid-cols-1 lg:grid-cols-2 justify-items-center mt-20 p-5">

          <form onSubmit={sendEmail} className="w-full max-w-md">
            <div className="w-full max-w-md">
              <div className="mb-7">
                <label className="block font-medium mb-2">Full name</label>
                <input
                  type="text"
                  name="Name"  // ✅ Ye add karo
                  className="w-full h-12 px-4 py-3 bg-[#1d1d1d] border border-neutral-700 rounded-md placeholder:text-neutral-500"
                  placeholder="Your full name"
                />
              </div>

              <div className="mb-7">
                <label className="block font-medium mb-2">Email address</label>
                <input
                  type="email"
                  name="email"  // ✅ Ye add karo
                  className="w-full h-12 px-4 py-3 bg-[#1d1d1d] border border-neutral-700 rounded-md placeholder:text-neutral-500"
                  placeholder="Your email address"
                />
              </div>

              <div className="mb-7">
                <label className="block font-medium mb-2">Mobile number</label>
                <input
                  type="Phone"
                  name="Phone"  // ✅ Ye add karo
                  className="w-full h-12 px-4 py-3 bg-[#1d1d1d] border border-neutral-700 rounded-md placeholder:text-neutral-500"
                  placeholder="Enter mobile number"
                />
              </div>

              <div className="mb-7">
                <label className="block font-medium mb-2">Subject</label>

                <select className="w-full h-12 px-4 py-3 bg-[#1d1d1d] border border-neutral-700 rounded-md placeholder:text-neutral-500"
                name="Subject">
                  <option>Data Scientist</option>
                  <option>Front end development</option>
                  <option>AI / ML</option>
                  <option>Figma UL/UX</option>
                  <option>Mysql</option>
                  <option>Full Stack Development</option>
                  <option>React Complete</option>
                  <option>CyberSecurity</option>
                </select>
               
              </div>

              <div className="mb-7">
                <label className="block font-medium mb-2">Message</label>
                <textarea
                  rows="6"
                  name="Message"  // ✅ Ye add karo
                  className="w-full px-4 py-3 bg-[#1d1d1d] border border-neutral-700 rounded-md placeholder:text-neutral-500 resize-none"
                  placeholder="Write your message here..."
                ></textarea>
              </div>

              <button className="w-full bg-white text-black font-medium rounded-lg py-3 hover:bg-gray-200 flex items-center justify-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h11M3 6h18M3 14h11m-4 8h8m-2-2v4m-6-4v4m6-4H9" />
                </svg>
                Send message
              </button>
            </div>
          </form>

          {/* Right Column - Contact Info */}
          <div className="w-full max-w-sm space-y-10 mt-12 lg:mt-0 text-left flex flex-col gap-5">

            <div className="flex gap-5 mt-5">
              <div>
                <p className="bg-[#1a1919] text-white p-3 border border-neutral-800  rounded-lg mb-5">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-shield-check h-5 w-5 text-white">
                    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 
                     4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 
                     0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"
                    />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                </p>
              </div>

              <div>
                <h2 className="font-bold text-lg mb-1">Email</h2>
                <p className="text-[#a3a3a3] mb-1">For support or any questions:</p>
                <a href="mailto:hello@edux.com" className="font-medium hover:underline">hello@edux.com</a>
              </div>
            </div>

            <div className="flex gap-5">
              <div>
                <p className="bg-[#1a1919] text-white p-3 border border-neutral-800  rounded-lg mb-5">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-shield-check h-5 w-5 text-white">
                    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 
                     4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 
                     0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"
                    />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                </p>
              </div>

              <div>
                <h2 className="font-bold text-lg mb-1">Phone</h2>
                <p className="text-[#a3a3a3] mb-1">Mon-Fri from 9am to 5pm.</p>
                <a href="tel:+1555234987" className="font-medium hover:underline">+1 (555) 234-987</a>
              </div>
            </div>
            <div className="flex gap-5">
              <div>
                <p className="bg-[#1a1919] text-white p-3 border border-neutral-800  rounded-lg mb-5">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-shield-check h-5 w-5 text-white">
                    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 
                     4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 
                     0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"
                    />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                </p>
              </div>

              <div>
                <h2 className="font-bold text-lg mb-1">Our Office</h2>
                <p className="text-[#a3a3a3] mb-1">123 Learning Lane</p>
                <p className="font-medium">Education City, EC 54321</p>
              </div>
            </div>

            <div className="flex gap-5 ">
              <div>
                <p className="bg-[#1a1919] text-white p-3 border border-neutral-800  rounded-lg mb-5">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-shield-check h-5 w-5 text-white">
                    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 
                     4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 
                     0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"
                    />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                </p>
              </div>

              <div>
                <h2 className="font-bold text-lg mb-1">Business Hours</h2>
                <p className="text-[#a3a3a3] mb-1">Monday - Friday: 9am - 5pm PST</p>
                <p className="font-medium">Weekend: Closed</p>
              </div>
            </div>

          </div>
        </div>
      </div>


      <div className="min-h-screen bg-black flex flex-col items-center justify-center p-3 mt-10 ">
        <h2 className="text-white text-4xl lg:text-5xl font-semibold mb-1 lg:mb-4 text-center">
          Frequently Asked Questions
        </h2>

        <div className="w-full max-w-3xl space-y-4 mt-10">
          {faqs.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={i}
                className="bg-[#0c0c0c] hover:bg-[#161616] border border-neutral-800 rounded-xl lg:text-[18px]  [@media(max-width:450px)]:text-[13px] overflow-hidden shadow-md "
              >
                <button
                  onClick={() => toggle(i)}
                  className="flex items-start justify-between w-full pt-8 p-4   "
                >
                  <span className="loading-none text-left ">{item.q}</span>
                  <svg
                    className={`w-5 h-5 text-white transition-transform duration-200 ${isOpen ? "rotate-180" : "rotate-0 "
                      }`}
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                <div
                  className={`pl-5 pr-2 pb-3 max-w-180 text-gray-300 text-sm leading-relaxed transition-all duration-300 ease-in-out ${isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                    } overflow-hidden`}
                >
                  {item.a}
                </div>
              </div>
            );
          })}
        </div>
      </div>


    </div>
  );
}

export default Contact;
