import React from "react";

function Courses() {
  return (
    <>
    <div className="bg-black text-white pt-15 p-3 ">
      <div className="max-w-7xl m-auto  border-t border-neutral-800 "> 
        <div className="text-center mt-30">
            <span className='font-medium'>Our Misson</span>
            <h1 className='text-4xl m-1 lg:m-0 lg:text-5xl font-semibold'>Democratizing education for all</h1>
            <p className='max-w-230 text-[#a3a3a3] text-[18px] lg:text-[20px]  m-auto mt-6'>We believe that everyone deserves access to high-quality education. Our mission is to empower individuals to achieve their personal and professional goals through accessible, affordable, and engaging online learning experiences.</p>
          </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 mt-20 gap-10 max-w-7xl m-auto sm:p-5  ">

          <div className="box border border-neutral-700 w- rounded-lg flex flex-col justify-center p-7 px-4 gap-y-1 text-center">
            <p className='text-[#a3a3a3]'>Student</p>
            <h2 className='text-3xl lg:text-4xl font-semibold'>100,000+</h2>
          </div>

          <div className="box border border-neutral-700 w- rounded-lg flex flex-col justify-center gap-y-1 text-center">
            <p className='text-[#a3a3a3]'>Courses</p>
            <h2 className='text-4xl font-semibold'>250+</h2>
          </div>

          <div className="box border border-neutral-700 w- rounded-lg flex flex-col justify-center p-7 gap-y-1 text-center">
            <p className='text-[#a3a3a3]'>Instructors</p>
            <h2 className='text-4xl font-semibold'>150+</h2>
          </div>

          <div className="box border border-neutral-700 w- rounded-lg flex flex-col justify-center gap-y-1  text-center">
            <p className='text-[#a3a3a3]'>Countries</p>
            <h2 className='text-4xl font-semibold'>180+</h2>
          </div>
        </div>

        <div className="our-story mt-20 grid lg:grid-cols-2 gap-10 justify-items-center items-center max-w-7xl m-auto p-2">

          <div className="mt-25 ">
            <h1 className='text-4xl font-bold'>Our Story</h1>
            <p className='mt-5 sm:mr-10 lg:max-w-140 text-[#a3a3a3] text-[20px]'>Founded in 2020, EDUX started with a simple idea: to make learning new skills easier and more accessible. What began as a small project by a group of passionate educators and technologists has grown into a global platform serving learners from all walks of life.</p>
            <p className='mt-3  lg:max-w-150 text-[#a3a3a3] text-[20px]'>We are proud of our journey and excited for what the future holds. Our commitment to quality and student success remains at the core of everything we do.</p>
            <button className='font-medium px-8 py-3 rounded-lg bg-white text-black hover:bg-gray-200 mt-10'>Get in touch </button>

          </div>

          <div className="img">
            <img src="img1.jpg" className='mt-7 rounded-lg lg:w-140 lg:h-95 items-center' />
          </div>
        </div>


        <div className="our-value mt-30 p-1">
          <div className="text-center">
            <h1 className='text-4xl font-bold'>Our Values </h1>
            <p className='text-[#a3a3a3] text-[20px] mt-3'>The principles that guide everything we do.</p>
          </div>

          <div className="boxes mt-5 grid sm:grid-cols-2 lg:grid-cols-3 max-w-7xl m-auto justify-items-center  gap-10">
            <div className="box border border-neutral-800 p-6 rounded-lg">
              <p className='mb-5 mt-2'>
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
                  className="lucide lucide-heart h-5 w-5 text-white"
                >
                  <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 
           .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 
           5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"
                  />
                </svg>

              </p>
              <h1 className='text-[20px] font-semibold'>Student First</h1>
              <p className='mt-3 text-[#a3a3a3] '>Every decision we make prioritizes the learning experience and success of our students.</p>
            </div>

            <div className="box border border-neutral-800 p-6 rounded-lg">
              <p className='mb-5 mt-2'>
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
                  className="lucide lucide-zap h-5 w-5 text-white"
                >
                  <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 
           .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 
           .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 
           1 0 0 0 11 14z"
                  />
                </svg>

              </p>
              <h1 className='text-[20px] font-semibold'>Innovation</h1>
              <p className='mt-3 text-[#a3a3a3] '>We continuously improve our platform and teaching methods to stay ahead of the curve.</p>
            </div>

            <div className="box border border-neutral-800  p-6 rounded-lg">
              <p className=' mt-2 mb-5'>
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
                  className="lucide lucide-shield-check h-5 w-5 text-white "
                >
                  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 
                  20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 
                  1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"
                  />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </p>
              <h1 className='text-[20px] font-semibold'>Quality</h1>
              <p className='mt-3 text-[#a3a3a3]'>We maintain the highest standards in course content, instruction, and platform reliability.</p>
            </div>
          </div>
        </div>

    </div>
    </>
  );
}

export default Courses;
