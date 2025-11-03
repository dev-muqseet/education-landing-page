
import React from "react";
import { FaUser, FaStar } from "react-icons/fa";
import { PiPlayCircleLight } from "react-icons/pi";

const courses = [
  {
    title: "Data Science",
    rating: 4.2,
    reviews: "(4,892)",
    students: "12k students",
    lessons: "36 lessons",
    price: 5999,
    level: "Beginner",
    img: "data.avif",
  },
  {
    title: "The Complete React",
    rating: 4.8,
    reviews: "(4,892)",
    students: "12k students",
    lessons: "36 lessons",
    price: 2999,
    level: "Advance",
    img: "react.avif",
  },
  {
    title: "Figma UI/UX Design",
    rating: 4.9,
    reviews: "(4,892)",
    students: "12k students",
    lessons: "36 lessons",
    price: 4999,
    level: "Intermediate",
    img: "figma.avif",
  },
  {
    title: "AI / ML",
    rating: 4.2,
    reviews: "(4,892)",
    students: "12k students",
    lessons: "36 lessons",
    price: 25999,
    level: "Beginner",
    img: "ai.webp",
  },
  {
    title: "Cybersecurity",
    rating: 4.8,
    reviews: "(4,892)",
    students: "12k students",
    lessons: "36 lessons",
    price: 1599,
    level: "Intermediate",
    img: "cyber.jpg",
  },
  {
    title: "Frontend Developer",
    rating: 4.9,
    reviews: "(4,892)",
    students: "12k students",
    lessons: "36 lessons",
    price: 179,
    level: "Beginner",
    img: "front.avif",
  },
  {
    title: "Full Stack Developer",
    rating: 4.2,
    reviews: "(4,892)",
    students: "12k students",
    lessons: "36 lessons",
    price: 9999,
    level: "All level",
    img: "stack.avif",
  },
  {
    title: "The Complete SQL",
    rating: 4.9,
    reviews: "(4,892)",
    students: "12k students",
    lessons: "36 lessons",
    price: 3999,
    level: "Intermediate",
    img: "sql.png",
  },
];

const CourseGrid = () => {
  // ✅ WhatsApp integration
  const handleWhatsApp = (course) => {
    const phoneNumber = "918793061618"; // 👈 replace with your number (without + or spaces)
    const message = `Hello! I am interested in enrolling for the *${course.title}* course.

  Course name: ${course.title}
  Course Level: ${course.level}
  Lessons: ${course.lessons}
  Students: ${course.students}
  Rating: ${course.rating} ${course.reviews}
  Price: $${course.price}

Please share more details about this course.`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

    window.open(whatsappURL, "_blank");
  };

  return (
    <>
      <div className="border-t border-neutral-800 max-w-7xl m-auto mt-40">
        <div className="Our-courses text-center mt-15">
          <h1 className="text-[50px] font-bold text-white">Our Courses</h1>
          <p className="max-w-[700px] m-auto mt-5 text-[18px] font-medium text-[#a3a3a3] p-2">
            Find the perfect course to help you achieve your goals. From beginner
            to advanced, we have something for everyone.
          </p>
        </div>
      </div>

      <div className="bg-black min-h-screen max-w-7xl mx-auto mt-20 p-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-15">
          {courses.map((course, i) => (
            <div
              key={i}
              className="bg-[#0d0d0d] rounded-xl overflow-hidden shadow-lg border border-gray-800
           transition-transform duration-300 hover:shadow-xl hover:scale-101"
            >
              <img
                src={course.img}
                alt={course.title}
                className="w-full h-60 object-cover"
              />

              <div className="p-5">
                {/* Top Info */}
                <div className="flex justify-between text-gray-400 text-sm mb-2">
                  <span className="flex items-center gap-1">
                    <PiPlayCircleLight className="text-lg" /> {course.lessons}
                  </span>
                  <span className="flex items-center gap-1">
                    <FaUser className="text-sm" /> {course.students}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-white text-lg font-semibold flex mb-2">
                  {course.title}
                </h3>

                {/* Rating */}
                <div className="flex items-center gap-1 text-white text-sm mb-2">
                  <FaStar />
                  <span>{course.rating}</span>
                  <span className="text-gray-400">{course.reviews}</span>
                </div>

                {/* Price & Level */}
                <div className="flex justify-between items-center">
                  <p className="text-white text-xl font-bold mt-1">₹ {course.price}</p>
                  <span className="text-xs text-gray-300 bg-gray-800 px-2 py-1 rounded-md capitalize">
                    {course.level}
                  </span>
                </div>

                {/* Enroll Button */}
                <button
                  onClick={() => handleWhatsApp(course)}
                  className="w-full flex justify-center items-center gap-2 mt-6 bg-white text-black font-bold text-[15px] py-2 rounded-md hover:bg-gray-300 transition cursor-pointer"
                >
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
                    className="lucide lucide-user-plus h-4 w-4"
                  >
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <line x1="19" y1="8" x2="19" y2="14" />
                    <line x1="22" y1="11" x2="16" y2="11" />
                  </svg>
                  Enroll Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default CourseGrid;





