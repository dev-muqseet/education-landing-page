import React from "react";
import Navbar from './component/Navbar/Navbar'
import Home from './component/Home/Home'
import Courses from "./component/Courses/Courses";
import Servies from "./component/Servies/Servies";  
import Contact from './component/Contact/Contact'
import Blog from './component/Blog/Blog'
import Footer from "./component/Footer/Footer";

function App() {
  return (
    <div>
      <Navbar />
      <section id="home"><Home /></section>
      <section id="courses"><Courses /></section>
      <section id="servies"><Servies /></section>
      <section id="blog"><Blog /></section>
      <section id="contact"><Contact /></section>
      <Footer />
    </div>
  );
}

export default App;
