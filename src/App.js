import React from "react";

import Navbar from "./components/Navbar";
import Menu from "./components/Menu";
import Hero from "./components/Hero";
import TopicSearch from "./components/TopicSearch";
import CourseSection from "./components/CourseSection";
import ReviewSection from "./components/ReviewSection";
import Footer from "./components/Footer";

import "./styles/nav.css";
import "./styles/menu.css";
import "./styles/center.css";

function App() {

    return (
        <>
            <Navbar />

            <Menu />

            <div className="content">

                <Hero />

                <TopicSearch />

                <CourseSection />

                <ReviewSection />

            </div>

            <Footer />
        </>
    );
}

export default App;