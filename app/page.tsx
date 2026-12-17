import { Metadata } from "next";
import Sidebar from "./sections/sidebar";
import Hero from "./sections/hero";
import About from "./sections/about";
import Experience from "./sections/experience";
import Projects from "./sections/projects";
import Contact from "./sections/contact";

export const metadata: Metadata = {
    title: "Dawit's Portfolio",
    description: "Portfolio By Dawit"
};

export default function Home() {
    const t: T = {a: "", struct: { x: 0, y: ""} }
    console.log(t, JSON.stringify(t));
    return (
        <>
            <Sidebar/>
            <Hero/>
            <About/>
            <Experience/>
            <Projects/>
            <Contact/>
        </>
    );
};
