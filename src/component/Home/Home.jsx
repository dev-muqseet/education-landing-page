import React from "react";

function Home() {
  return (
    <>
      <div className=" bg-black text-white pt-1">
        <div className="text text-center p-1 mt-20">

          <div className='flex justify-center mt-18 p-2'>
            <h1 className='text-3xl sm:text-4xl lg:text-7xl text-center font-semibold max-w-120 sm:max-w-150 lg:max-w-200'>We only teach what we are really really good at.</h1>
          </div>
        </div>

        <div className="btn flex justify-center gap-10 items-center mt-18">
          <a href="#courses" className='font-[600] text-[12px] sm:text-[15px] lg:text-[14px] px-5 py-3  rounded-lg bg-white text-black hover:bg-gray-200 flex items-center gap-3'>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              data-lucide="book-open"
              className="lucide lucide-book-open h-4 w-4"
            >
              <path d="M12 7v14" />
              <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" />
            </svg>
            Explor Courses</a>
          <a href="#contact" className='group text-[12px] sm:text-[13px] lg:text-[15px] text-[#a3a3a3] hover:text-white inline-flex items-center' > Learn more
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              data-lucide="arrow-right"
              className="ml-2 inline-block align-middle transition-transform duration-150 ease-in-out group-hover:translate-x-1"
            >
              <path d="M5 12h14"></path>
              <path d="m12 5 7 7-7 7"></path>
            </svg>
          </a>
        </div>

        <div className="views flex flex-wrap justify-center gap-9 mt-20 justify-items-center">
          <div className="flex items-center gap-1">
            <h1 className='font-bold text-[18px]  flex gap-2 items-center'>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                data-lucide="users"
                className="lucide lucide-users h-5 w-5"
              >
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <path d="M16 3.128a4 4 0 0 1 0 7.744" />
                <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                <circle cx="9" cy="7" r="4" />
              </svg>

              10,000+</h1>
            <p className='text-[#a3a3a3]'>Active Stduents</p>
          </div>
          <div className="flex items-center gap-2">
            <h1 className='font-bold text-[18px] flex gap-2 items-center '>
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
                className="lucide lucide-star h-5 w-5 fill-white text-white"
              >
                <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 
           1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 
           2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 
           2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 
           2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 
           2.122 0 0 0 1.597-1.16z"
                />
              </svg>

              4.5/5</h1>
            <p className='text-[#a3a3a3]'>Average rating</p>
          </div>
          <div className="flex items-center gap-2">
            <h1 className='font-bold text-[18px] flex gap-2 items-center'>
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
                className="lucide lucide-award h-5 w-5"
              >
                <path d="m15.477 12.89 
           1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 
           2.686a.5.5 0 0 1-.81-.469l1.514-8.526"
                />
                <circle cx="12" cy="8" r="6" />
              </svg>

              50,000+</h1>
            <p className='text-[#a3a3a3]'>Certificates Earned</p>
          </div>
        </div>

        <div className="courses mt-40 bg-[#0a0a0a] p-4 lg:p-3 w-full overflow-hidden border-t border-neutral-800  ">
          <div className='mt-15 max-w-7xl m-auto'>
            <h1 className='text-[30px] lg:text-[40px] font-bold '>Featured Courses</h1>
            <p className='mt-5 text-[20px] text-[#a3a3a3]'>Start learning from our most popular courses today.</p>



            <div className="grid grid-cols-1 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 lg:gap-7 ">

              <div className="box mt-15 rounded-lg">
                <div className="aspect-[16/9]  ">
                  <img src="img1.jpg" alt="img" className='w-full border border-neutral-700 rounded-lg h-full object-cover transition-transform duration-500 ease-in-out hover:scale-102 ' />
                </div>

                <div className="flex gap-3 text-[14px] mt-3 text-[#a3a3a3]">
                  <p className="flex items-center gap-2"> <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-play-circle h-3.5 w-3.5"
                  >
                    <path d="M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z" />
                    <circle cx="12" cy="12" r="10" />
                  </svg>36 lessons</p>
                  <span>•</span>
                  <p className="flex items-center gap-2"> <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-clock h-3.5 w-3.5"
                  >
                    <path d="M12 6v6l4 2" />
                    <circle cx="12" cy="12" r="10" />
                  </svg>24 courses</p>
                </div>

                <h1 className='font-bold text-[18px] mt-2'>Modern Web Development</h1>
                <p className='text-[15px] font-bold my-2'>4.2 <span className='text-[#a3a3a3]'>(4,892)</span></p>

                <div className="flex items-center justify-between ">
                  <p className='font-bold text-[20px] mt-1'>$499</p>
                  <p className="bg-[#1a1919] text-[13px] text-[#d4d4d4] font-medium px-3 py-1 rounded-2xl">New</p>
                </div>
              </div>

              <div className="box  mt-15 pb-20">
                <div className="aspect-[16/9]">
                  <img src="web1.jpg" alt="img" className='w-full border border-neutral-700 rounded-lg h-full overflow-hidden transition-transform duration-500 ease-in-out hover:scale-101  ' />
                </div>
                <div className="flex gap-3 text-[14px] my-3 text-[#a3a3a3]">
                  <p className="flex items-center gap-2"> <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-play-circle h-3.5 w-3.5"
                  >
                    <path d="M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z" />
                    <circle cx="12" cy="12" r="10" />
                  </svg>36 lessons</p>
                  <span>•</span>
                  <p className="flex items-center gap-2"> <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-clock h-3.5 w-3.5"
                  >
                    <path d="M12 6v6l4 2" />
                    <circle cx="12" cy="12" r="10" />
                  </svg>24 courses</p>
                </div>

                <h1 className='font-bold text-[18px] mt-2'>Advance UI/UX Design</h1>
                <p className='text-[15px] font-bold my-2'>4.2 <span className='text-[#a3a3a3]'>(4,892)</span></p>

                <div className="flex items-center justify-between ">
                  <p className='font-bold text-[20px] mt-1'>$499</p>
                  <p className="bg-[#1a1919] text-[13px] text-[#d4d4d4] font-medium px-3 py-1 rounded-2xl">Bestceller</p>
                </div>

              </div>

              <div className="box  mt-15">
                <div className="aspect-[16/9]">
                  <img src="figma.avif" alt="img" className='w-full border border-neutral-700 rounded-lg h-full object-cover transition-transform duration-500 ease-in-out hover:scale-101 ' />
                </div>
                <div className="flex gap-3 text-[14px] my-3 text-[#a3a3a3]">
                  <p className="flex items-center gap-2"> <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-play-circle h-3.5 w-3.5"
                  >
                    <path d="M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z" />
                    <circle cx="12" cy="12" r="10" />
                  </svg>36 lessons</p>
                  <span>•</span>
                  <p className="flex items-center gap-2"> <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-clock h-3.5 w-3.5"
                  >
                    <path d="M12 6v6l4 2" />
                    <circle cx="12" cy="12" r="10" />
                  </svg>24 courses</p>
                </div>

                <h1 className='font-bold text-[18px] mt-2'>Digital Marketing Mastery</h1>
                <p className='text-[15px] font-bold my-2'>4.2 <span className='text-[#a3a3a3]'>(4,892)</span></p>

                <div className="flex items-center justify-between ">
                  <p className='font-bold text-[20px] mt-1'>$149</p>
                  <p className="bg-[#1a1919] text-[13px] text-[#d4d4d4] font-medium px-3 py-1 rounded-2xl">Popular</p>
                </div>

              </div>
            </div>
          </div>
        </div>

        <div className="mt-15 px-6 ms:px-25 ">
          <div className="mt-20 text-start lg:text-center">
            <p className='text-[18px] font-bold'>Learn Smarter</p>
            <h1 className='text-4xl font-bold mb-5'>Everything you need to succeed</h1>
            <p className='text-[21px] text-[#a3a3a3]  lg:max-w-190 m-auto'>We've designed our platform to provide a seamless and effective learning experience.</p>
          </div>

          <div className="gap-10 mt-20 max-w-7xl m-auto grid grid-cols-1 lg:grid-cols-3">
            <div className="">
              <h1 className='text-[20px] font-bold'>Expert Instructors</h1>
              <p className='mt-5 mb-5 text-[18px] text-[#a3a3a3] max-w-150 lg:max-w-120'>Learn from the best. Our instructors are industry leaders with years of practical experience and a passion for teaching.</p>
              <a href="#" className='flex items-center text-[15px] font-bold hover:text-gray-300 '>
                Meet our instructors
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  data-lucide="arrow-right"
                  className="ml-2 inline-block align-middle"
                >
                  <path d="M5 12h14"></path>
                  <path d="m12 5 7 7-7 7"></path>
                </svg>
              </a>
            </div>

            <div className="">
              <h1 className='text-[20px] font-bold'>Expert Instructors</h1>
              <p className='mt-5 mb-5 text-[18px] text-[#a3a3a3] max-w-150 lg:max-w-120'>Learn from the best. Our instructors are industry leaders with years of practical experience and a passion for teaching.</p>
              <a href="#" className=' text-[15px] font-bold hover:text-gray-300'>Meet our instructors
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  data-lucide="arrow-right"
                  className="ml-2 inline-block align-middle"
                >
                  <path d="M5 12h14"></path>
                  <path d="m12 5 7 7-7 7"></path>
                </svg>
              </a>
            </div>

            <div className="">
              <h1 className='text-[20px] font-bold'>Expert Instructors</h1>
              <p className='mt-5 mb-5 text-[18px] text-[#a3a3a3] max-w-150 lg:max-w-120'>Learn from the best. Our instructors are industry leaders with years of practical experience and a passion for teaching.</p>
              <a href="#" className=' text-[15px] font-bold hover:text-gray-300 '>Meet our instructors
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  data-lucide="arrow-right"
                  className="ml-2 inline-block align-middle"
                >
                  <path d="M5 12h14"></path>
                  <path d="m12 5 7 7-7 7"></path>
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="learning bg-[#0a0a0a] mt-25 border-t border-neutral-800 p-4 pb-30 ">
          <div className="learning pt-30 max-w-7xl m-auto">
            <h1 className='text-3xl lg:text-4xl font-semibold '>Choose Your Learning Path</h1>
            <p className='mt-3 text-[19px] max-w-160 text-[#a3a3a3]'>Structured courses designed to take you from beginner to expert in your chosen field.</p>

            <div className="grid sm:grid-cols-1 lg:grid-cols-2 gap-5">
              <div className="boxes bg-[#0a0a0a]  rounded-lg border border-neutral-800 hover:border-neutral-700 transition duration-200 ease-in-out mt-4  p-10">
                <div className="flex justify-between">
                  <h1 className='bg-[#1a1919] text-white p-3 rounded-sm'>  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-code h-6 w-6 text-white "
                  >
                    <path d="m16 18 6-6-6-6"></path>
                    <path d="m8 6-6 6 6 6"></path>
                  </svg> </h1>

                  <div>
                    <span className="bg-[#1a1919] px-3 py-2 rounded-2xl font-bold text-[#d4d4d4] text-[13px]">2 Courses</span>
                  </div>
                </div>

                <div className="mt-7 ">
                  <h1 className='text-2xl font-bold mb-3'>Full Stack Developer</h1>
                  <p className='mb-3 text-[#a3a3a3] text-[15px]'>Master both frontend and backend development. Build complete web applications from scratch.</p>

                  <div className="p-5 flex flex-col gap-2 mb-2" style={{ color: "#a3a3a3" }}>
                    <p>HTML, CSS & JavaScript</p>
                    <p>React & Node.js</p>
                    <p>Database Design & APIs</p>
                  </div>
                  <a href="#courses" className='font-bold'>View path details</a>
                </div>
              </div>

              <div className="boxes bg-[#0a0a0a]  rounded-lg border border-neutral-800 hover:border-neutral-700 transition duration-200 ease-in-out mt-4 p-10">
                <div className="flex justify-between">
                  <h1 className='bg-[#1a1919] text-white p-3 rounded-sm'> <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    data-lucide="bar-chart"
                    className="lucide lucide-bar-chart h-6 w-6 text-white"
                  >
                    <path d="M5 21v-6" />
                    <path d="M12 21V9" />
                    <path d="M19 21V3" />
                  </svg></h1>
                  <div>
                    <span className="bg-[#1a1919] px-3 py-2 rounded-2xl font-bold text-[#d4d4d4] text-[13px]">1 Courses</span>
                  </div>
                </div>

                <div className="mt-7">
                  <h1 className='text-2xl font-bold mb-3'>Data Scientist</h1>
                  <p className='mb-3 text-[#a3a3a3]'>Learn to analyze data, build predictive models, and extract valuable insights using Python.</p>

                  <div className="p-5 flex flex-col gap-2 mb-2" style={{ color: "#a3a3a3" }}>
                    <p>Python for Data Science</p>
                    <p>Machine Learning & AI</p>
                    <p>Data Visualization</p>
                  </div>
                  <a href="#courses" className='font-bold'>View path details</a>
                </div>
              </div>

              <div className="boxes bg-[#0a0a0a]  rounded-lg border border-neutral-700 hover:border-neutral-500 transition duration-200 ease-in-out mt-4 p-10">
                <div className="flex justify-between">
                  <h1 className='bg-[#1a1919] text-white p-3 rounded-sm'>  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    data-lucide="palette"
                    className="lucide lucide-palette h-6 w-6 text-white"
                  >
                    <path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z" />
                    <circle cx="13.5" cy="6.5" r="0.5" fill="currentColor" />
                    <circle cx="17.5" cy="10.5" r="0.5" fill="currentColor" />
                    <circle cx="6.5" cy="12.5" r="0.5" fill="currentColor" />
                    <circle cx="8.5" cy="7.5" r="0.5" fill="currentColor" />
                  </svg></h1>
                  <div>
                    <span className="bg-[#1a1919] px-3 py-2 rounded-2xl font-bold text-[#d4d4d4] text-[13px]">4 Courses</span>
                  </div>
                </div>

                <div className="mt-7">
                  <h1 className='text-2xl font-bold mb-3'>Product Designer</h1>
                  <p className='mb-3 text-[#a3a3a3]'>Create beautiful, user-centered designs. Learn the complete design process from research to prototyping.</p>

                  <div className="p-5 flex flex-col gap-2 mb-2" style={{ color: "#a3a3a3" }}>
                    <p>User Research & Testing</p>
                    <p>UI/UX Design Principles</p>
                    <p>Figma & Design Systems</p>
                  </div>
                  <a href="#courses" className='font-bold'>View path details</a>
                </div>
              </div>

              <div className="boxes bg-[#0a0a0a]  rounded-lg border border-neutral-700 hover:border-neutral-500 transition duration-200 ease-in-out mt-4 p-10">
                <div className="flex justify-between">
                  <h1 className='bg-[#1a1919] text-white p-3 rounded-sm'>  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    data-lucide="megaphone"
                    className="lucide lucide-megaphone h-6 w-6 text-white"
                  >
                    <path d="M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" />
                    <path d="M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14" />
                    <path d="M8 6v8" />
                  </svg></h1>
                  <div>
                    <span className="bg-[#1a1919] px-3 py-2 rounded-2xl font-bold text-[#d4d4d4] text-[13px]">3 Courses</span>
                  </div>
                </div>

                <div className="mt-7">
                  <h1 className='text-2xl font-bold mb-3'>Digital Marketer</h1>
                  <p className='mb-3 text-[#a3a3a3]'>Master the art of online marketing. Learn to drive traffic, engage audiences, and convert leads.</p>

                  <div className="p-5 flex flex-col gap-2 mb-2" style={{ color: "#a3a3a3" }}>
                    <p>SEO & Content Marketing</p>
                    <p>Social Media Strategy</p>
                    <p>PPC & Email Campaigns</p>
                  </div>
                  <a href="#courses" className='font-bold'>View path details</a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="platfom max-w-7xl m-auto mt-25 text-center">

          <h1 className='text-4xl font-semibold'>A complete learning platform</h1>
          <p className='mt-2 text-[#a3a3a3] text-[19px]'>All the tools and features you need for a successful learning journey.</p>

          <div className="grid sm:grid-cols-1 lg:grid-cols-4 gap-y-20 text-center mt-30">

            <div className="flex flex-col items-center">
              <p className="bg-[#1a1919] text-white p-3 rounded-sm mb-5">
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
                  className="lucide lucide-video h-6 w-6 text-white"
                  style={{ strokeWidth: 1.5 }}
                >
                  <path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5" />
                  <rect x="2" y="6" width="14" height="12" rx="2" />
                </svg>
              </p>
              <h1 className='font-medium text-[19px]'>Study Materials</h1>
              <p className='text-[#a3a3a3] mt-1 ]'>Downloadable resources and practice <br /> exercises</p>
            </div>

            <div className="flex flex-col items-center">
              <p className="bg-[#1a1919] text-white p-3 rounded-sm mb-5">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  data-lucide="file-text"
                  className="lucide lucide-file-text h-6 w-6 text-white"
                  style={{ strokeWidth: 1.5 }}
                >
                  <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
                  <path d="M14 2v4a2 2 0 0 0 2 2h4" />
                  <path d="M10 9H8" />
                  <path d="M16 13H8" />
                  <path d="M16 17H8" />
                </svg>

              </p>
              <h1 className='font-medium text-[19px]'>HD Video Content</h1>
              <p className='text-[#a3a3a3] mt-1 ]'>Crystal-clear video lectures you can <br /> watch anytime</p>
            </div>

            <div className="flex flex-col items-center">
              <p className="bg-[#1a1919] text-white p-3 rounded-sm mb-5">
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
                  className="lucide lucide-message-circle h-6 w-6 text-white"
                  style={{ strokeWidth: 1.5 }}
                >
                  <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
                </svg>
              </p>
              <h1 className='font-medium text-[19px]'>Community Support</h1>
              <p className='text-[#a3a3a3] mt-1 ]'>Connect with fellow learners and <br /> instructors</p>
            </div>

            <div className=" flex flex-col items-center">
              <p className="bg-[#1a1919] text-white p-3 rounded-sm mb-5">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  data-lucide="trophy"
                  className="lucide lucide-trophy h-6 w-6 text-white"
                  style={{ strokeWidth: 1.5 }}
                >
                  <path d="M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978" />
                  <path d="M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978" />
                  <path d="M18 9h1.5a1 1 0 0 0 0-5H18" />
                  <path d="M4 22h16" />
                  <path d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z" />
                  <path d="M6 9H4.5a1 1 0 0 1 0-5H6" />
                </svg>
              </p>
              <h1 className='font-medium text-[19px]'>Certifications</h1>
              <p className='text-[#a3a3a3] mt-1 ]'>Earn recognized certificates upon <br /> completion</p>
            </div>

            <div className=" flex flex-col items-center ">
              <p className="bg-[#1a1919] text-white p-3 rounded-sm mb-5">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  data-lucide="smartphone"
                  className="lucide lucide-smartphone h-6 w-6 text-white"
                  style={{ strokeWidth: 1.5 }}
                >
                  <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
                  <path d="M12 18h.01" />
                </svg>
              </p>
              <h1 className='font-medium text-[19px]'>Mobile Learning</h1>
              <p className='text-[#a3a3a3] mt-1 ]'>Learn on the go with our mobile apps</p>
            </div>

            <div className=" flex flex-col items-center">
              <p className="bg-[#1a1919] text-white p-3 rounded-sm mb-5">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  data-lucide="headphones"
                  className="lucide lucide-headphones h-6 w-6 text-white"
                  style={{ strokeWidth: 1.5 }}
                >
                  <path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" />
                </svg>

              </p>
              <h1 className='font-medium text-[19px]'>Audio Lessons</h1>
              <p className='text-[#a3a3a3] mt-1 ]'>Listen to lectures while commuting or <br /> exercising</p>
            </div>

            <div className=" flex flex-col items-center">
              <p className="bg-[#1a1919] text-white p-3 rounded-sm mb-5">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  data-lucide="target"
                  className="lucide lucide-target h-6 w-6 text-white"
                  style={{ strokeWidth: 1.5 }}
                >
                  <circle cx="12" cy="12" r="10" />
                  <circle cx="12" cy="12" r="6" />
                  <circle cx="12" cy="12" r="2" />
                </svg>

              </p>
              <h1 className='font-medium text-[19px]'>Progress Tracking</h1>
              <p className='text-[#a3a3a3] mt-1 ]'>Monitor your learning journey with <br /> detailed analytics</p>
            </div>

            <div className=" flex flex-col items-center">
              <p className="bg-[#1a1919] text-white p-3 rounded-sm mb-5">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  data-lucide="target"
                  className="lucide lucide-target h-6 w-6 text-white"
                  style={{ strokeWidth: 1.5 }}
                >
                  <circle cx="12" cy="12" r="10" />
                  <circle cx="12" cy="12" r="6" />
                  <circle cx="12" cy="12" r="2" />
                </svg>

              </p>
              <h1 className='font-medium text-[19px]'>Lifetime Access</h1>
              <p className='text-[#a3a3a3] mt-1 ]'>One-time purchase with unlimited course <br /> access</p>
            </div>
          </div>
        </div>

        <div className="border-t-1 border-neutral-800 mt-35 p-2 ">
          <div className=" mt-25 pb-15 max-w-7xl bg-[#0a0a0a] m-auto text-center realtive overflow-hidden border border-neutral-800 rounded-2xl">
            <div className=" p-12 ">
              <h1 className='text-3xl lg:text-4xl font-bold'> Start learning today</h1>
              <p className='mt-7 text-[17px] lg:text-[18px] text-[#b8b6b6] font-medium max-w-140 m-auto'>Join over 100,000 students learning new skills and advancing their careers with EDUX.</p>
            </div>

            <div className="btn flex justify-center gap-10 items-center">
              <a href="#contact" className='font-bold px-4 py-3 sm:px-5 sm:py-2 lg:px-8 lg:py-3 text-[12px] sm:text-[13px] lg:text-[14px]  rounded-lg bg-white text-black hover:bg-gray-200 flex items-center gap-2'>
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
                  className="lucide lucide-play h-4 w-4"
                >
                  <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 
           .003 3.458l-12 7A2 2 0 0 1 5 19z"
                  />
                </svg>

                Explor Courses</a>
              <a href="#contact" className="text-[#a3a3a3] hover:text-white text-[11px] sm:text-[13px] lg:text-[16px]" >Learn more
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  data-lucide="arrow-right"
                  className="ml-2 inline-block align-middle transition-transform duration-150 ease-in-out group-hover:translate-x-1"
                >
                  <path d="M5 12h14"></path>
                  <path d="m12 5 7 7-7 7"></path>
                </svg>
              </a>
            </div>
          </div>




        </div>

      </div>
    </>
  );
}

export default Home;

