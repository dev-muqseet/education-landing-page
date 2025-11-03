import React from "react";

function Contact() {
  return (
    <div className="bg-black text-white pt-1 ">
      <div className="form text-center mt-30 border-t-1 border-neutral-800  max-w-7xl m-auto  ">
        <h1 className='text-4xl font-bold mt-30'>From the Blog </h1>
        <p className='text-[#a3a3a3] text-[19px] mt-3 max-w-150 m-auto p-2'>Insights, articles, and stories from our team of experts on learning, career development, and technology.</p>
      </div>

      <div className="grid sm:grid-cols-1 lg:grid-cols-3 max-w-7xl mx-auto p-4 gap-8 sm:px-35 lg:px-0">

        <div className="border border-neutral-800 hover:border-neutral-700 rounded-lg mt-10 transition p-4 lg:p-3">
          <div className="flex justify-center p-3">
            <img src="potfolio.avif" alt="Post" className="rounded-lg w-full object-cover" />
          </div>

          <div className="px-5 flex items-center gap-3">
            <span className="text-[13px] text-[#d4d4d4] flex items-center gap-2">  <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-calendar h-3.5 w-3.5"
            >
              <path d="M8 2v4" />
              <path d="M16 2v4" />
              <rect width="18" height="18" x="3" y="4" rx="2" />
              <path d="M3 10h18" />
            </svg> Oct 29, 2023</span>
            <span className="bg-[#101010] hover:bg-[#181818] px-4 py-1 rounded-3xl text-xs font-bold">
              Productivity
            </span>
          </div>

          <div className="px-5">
            <h1 className="text-lg mt-3 font-semibold">
              The Art of Effective Time Management for Students
            </h1>
            <p className="mt-3 text-[#a3a3a3] text-base">
              Discover proven techniques to balance your studies, work, and
              personal life without burning out.
            </p>
          </div>

          <div className="p-5 flex items-center">
            <img src="man1.jpg" alt="Author" className="w-10 h-10 rounded-full object-cover" />
            <div className="ml-3">
              <h1 className="font-medium capitalize">rohit</h1>
              <p className="text-[#a3a3a3] text-sm">5h read</p>
            </div>
          </div>
        </div>

        <div className="border border-neutral-800 hover:border-neutral-700 rounded-lg mt-10 transition p-2">
          <div className="flex justify-center p-5">
            <img src="img1.jpg" alt="Post" className="rounded-lg w-full object-cover" />
          </div>

          <div className="px-5 flex items-center gap-3">
            <span className="text-[13px] text-[#d4d4d4] flex items-center gap-2"> <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-calendar h-3.5 w-3.5"
            >
              <path d="M8 2v4" />
              <path d="M16 2v4" />
              <rect width="18" height="18" x="3" y="4" rx="2" />
              <path d="M3 10h18" />
            </svg> Oct 22, 2023</span>
            <span className="bg-[#101010] hover:bg-[#181818] px-4 py-1 rounded-3xl text-xs font-bold">
              Productivity
            </span>
          </div>

          <div className="px-5">
            <h1 className="text-lg mt-3 font-semibold">
              How to Build a Portfolio That Gets You Hired
            </h1>
            <p className="mt-3 text-[#a3a3a3] text-base">
              Your portfolio is your most important asset. Learn how to
              create a compelling showcase of your skills and projects.
            </p>
          </div>

          <div className="p-5 flex items-center">
            <img src="man2.jpg" alt="Author" className="w-10 h-10 rounded-full object-cover" />
            <div className="ml-3">
              <h1 className="font-medium capitalize">rohit</h1>
              <p className="text-[#a3a3a3] text-sm">8h read</p>
            </div>
          </div>
        </div>

        <div className="border border-neutral-800 hover:border-neutral-700 rounded-lg mt-10 transition p-2">
          <div className="flex justify-center p-5">
            <img src="AI.jpg" alt="Post" className="rounded-lg w-full object-cover" />
          </div>

          <div className="px-5 flex items-center gap-3">
            <span className="text-[13px] text-[#d4d4d4] flex items-center gap-2">  <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-calendar h-3.5 w-3.5"
            >
              <path d="M8 2v4" />
              <path d="M16 2v4" />
              <rect width="18" height="18" x="3" y="4" rx="2" />
              <path d="M3 10h18" />
            </svg> Oct 26, 2023</span>
            <span className="bg-[#101010] hover:bg-[#181818] px-4 py-1 rounded-3xl text-xs font-bold">
              Productivity
            </span>
          </div>

          <div className="px-5">
            <h1 className="text-lg mt-3 font-semibold">
              The Rise of AI in Education: What to Expect
            </h1>
            <p className="mt-3 text-[#a3a3a3] text-base">
              Artificial intelligence is transforming the learning
              landscape. We explore the trends and implications for
              students.
            </p>
          </div>

          <div className="p-5 flex items-center">
            <img src="man1.jpg" alt="Author" className="w-10 h-10 rounded-full object-cover" />
            <div className="ml-3">
              <h1 className="font-medium capitalize">rohit</h1>
              <p className="text-[#a3a3a3] text-sm">10h read</p>
            </div>
          </div>
        </div>


      </div>

    </div>
  );
}

export default Contact;
