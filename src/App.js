// src/App.js
import React, { lazy, Suspense, useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import "./styles/index.css";
import "./styles/portfolio.css";
import "./styles/arcade.css";
import "./styles/lab.css";
import Assistant from "./components/Assistant";
import LoadingPage from "./pages/LoadingPage";
import RouteBoundary from "./components/RouteBoundary";
import BackToTop from "./components/BackToTop";
import { featured } from "./assets/data/Showcase";
import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const Home = lazy(() => import("./pages/Home"));
const Resume = lazy(() => import("./pages/Resume"));
const About = lazy(() => import("./pages/About"));
const Experience = lazy(() => import("./pages/Experience"));
const ExpandedExperience = lazy(() => import("./pages/ExpandedExperience"));
const Projects = lazy(() => import("./pages/Projects"));
const DisplayProject = lazy(() => import("./pages/DisplayProject"));
const Contact = lazy(() => import("./pages/Contact"));
const Confirmation = lazy(() => import("./pages/Confirmation"));
const Error = lazy(() => import("./pages/Error"));

function App() {
  const { pathname, search, hash } = useLocation();
  useEffect(() => {
    // Some browsers return a Promise. React effects must not return it as cleanup.
    window.scrollTo({ top: 0 });
    const page = pathname.split("/").filter(Boolean).pop();
    const name =
      featured.find((p) => p.slug === page)?.name ||
      (page
        ? page
            .split("-")
            .filter(Boolean)
            .map((w) => w[0].toUpperCase() + w.slice(1))
            .join(" ")
        : "");
    document.title = name
      ? name + " | Yahav Corcos"
      : "Yahav Corcos | AI Engineer & Software Developer";
    document.getElementById("main").focus({ preventScroll: true });
  }, [pathname]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col">
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Navbar />
        <div aria-hidden="true" className="reading-progress" />
        <main id="main" tabIndex={-1} className="flex-1">
          <RouteBoundary key={pathname}>
            <Suspense fallback={<LoadingPage />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route
                  path="/index.html"
                  element={<Navigate to={{ pathname: "/", search, hash }} replace />}
                />
                <Route path="/home" element={<Navigate to="/" replace />} />
                <Route path="/resume" element={<Resume />} />
                <Route path="/about" element={<About />} />
                <Route path="/experience" element={<Experience />} />
                <Route path="/experience/:slug" element={<ExpandedExperience />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/projects/:slug" element={<DisplayProject />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/contact/confirmation" element={<Confirmation />} />
                <Route path="*" element={<Error />} />
              </Routes>
            </Suspense>
          </RouteBoundary>
        </main>
        <Footer />
        <BackToTop />
        <Assistant />
      </div>
    </MotionConfig>
  );
}

export default App;
