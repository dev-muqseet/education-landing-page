import { Link } from "react-scroll";
// export default Navbar;
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full text-white p-4 z-50 border-b border-neutral-800 bg-transparent backdrop-blur">
      <div className="max-w-7xl mx-auto flex items-center justify-between w-full">
        {/* Logo - Left Side */}
        <div className="text-3xl font-bold">EDUX</div>

        {/* Hamburger button (visible below 1024px) */}
        <button
          className="lg:hidden text-white"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Nav Links - Right Side */}
        <div
          className={`
            ${menuOpen ? "block" : "hidden"}
            absolute top-full left-0 w-full bg-black bg-opacity-90 lg:bg-transparent 
            lg:static lg:flex lg:justify-end lg:items-center lg:gap-10
            text-center lg:text-left px-4 py-4 lg:p-0
          `}
        >
           <Link
            to="home"
            smooth={true}
            duration={200}
            onClick={() => setMenuOpen(false)}
            className="block py-2 cursor-pointer"
          >
            Home
          </Link>
          <Link
            to="courses"
            smooth={true}
            duration={200}
            onClick={() => setMenuOpen(false)}
            className="block py-2 cursor-pointer"
          >
            Courses
          </Link>
          <Link
            to="servies"
            smooth={true}
            duration={200}
            onClick={() => setMenuOpen(false)}
            className="block py-2 cursor-pointer"
          >
            About Us
          </Link>
          <Link
            to="blog"
            smooth={true}
            duration={200}
            onClick={() => setMenuOpen(false)}
            className="block py-2 cursor-pointer"
          >
            Blog
          </Link>
          <Link
            to="contact"
            smooth={true}
            duration={200}
            onClick={() => setMenuOpen(false)}
            className="block py-2 cursor-pointer"
          >
            Contact
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;