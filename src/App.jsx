import React, { lazy, Suspense } from "react";
import Header from "./components/Header";
import "./components/styles.css";

const About = lazy(() => import("./components/About"));
const Skills = lazy(() => import("./components/Skills"));
const Projects = lazy(() => import("./components/Projects"));
const Resume = lazy(() => import("./components/Resume"));
const Contact = lazy(() => import("./components/Contact"));
const Footer = lazy(() => import("./components/Footer"));

export default function App() {
  return (
    <>
      <Header />

      <Suspense fallback={<h3 style={{ textAlign: "center" }}>Loading...</h3>}>
        <About />
        <Skills />
        <Projects />
        <Resume />
        <Contact />
        <Footer />
      </Suspense>
    </>
  );
}
