import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar     from "./components/Navbar";
import Hero       from "./components/Hero";
import About      from "./components/About";
import Skills     from "./components/Skills";
import Projects   from "./components/Projects";
import Experience    from "./components/Experience";
import Publications  from "./components/Publications";
import Blog          from "./components/Blog";
import Contact    from "./components/Contact";
import Footer     from "./components/Footer";

import BlogPost          from "./pages/BlogPost";
import AllPosts          from "./pages/AllPosts";
import AllProjects       from "./pages/AllProjects";
import AllPublications   from "./pages/AllPublications";

function Portfolio() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Publications />
        <Blog />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"           element={<Portfolio />} />
        <Route path="/projects"       element={<AllProjects />} />
        <Route path="/blog"           element={<AllPosts />} />
        <Route path="/blog/:slug"     element={<BlogPost />} />
        <Route path="/publications" element={<AllPublications />} />
      </Routes>
    </BrowserRouter>
  );
}
