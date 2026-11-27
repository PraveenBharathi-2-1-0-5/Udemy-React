import React from "react";
import CourseCard from "./CourseCard";
import one from "../images/course_img_1.jpg"
import two from "../images/course_img_2.jpg"
import three from "../images/course_img_3.jpg"
import four from "../images/course_img_4.jpg"
import five from "../images/course_img_5.jpg"

function CourseSection() {

    const courses = [
        {
            image: one,
            title: "AI Engineer Agentic Track: The Complete Agent & MCP Course",
            instructor: "Ed Donner, Ligency",
            rating: "4.7",
            reviews: "49,695",
            price: "₹459.00",
            oldPrice: "₹799.00"
        },
        {
            image: two,
            title: "AI Engineer Core Track: LLM Engineering, RAG, QLoRA, Agents",
            instructor: "Ed Donner, Ligency",
            rating: "4.6",
            reviews: "41,249",
            price: "₹759.00",
            oldPrice: "₹4,799.00"
        },
        {
            image: three,
            title: "The Complete Claude Code & Claude Cowork Masterclass",
            instructor: "Prof. Ryan Ahmed",
            rating: "4.8",
            reviews: "44,813",
            price: "₹959.00",
            oldPrice: "₹8,819.00"
        },
        {
            image: four,
            title: "100 Days of Code: The Complete Python Pro Bootcamp",
            instructor: "Dr. Angela Yu",
            rating: "4.9",
            reviews: "344,813",
            price: "₹1,959.00",
            oldPrice: "₹9,819.00"
        },
        {
            image: five,
            title: "Microsoft Excel - Excel from Beginner to Advanced",
            instructor: "Kyle Pew, Excel Expert",
            rating: "4.5",
            reviews: "524,912",
            price: "₹659.00",
            oldPrice: "₹3,720.00"
        }
    ];

    return (
        <section className="course-section">

            <h2>Trending Courses</h2>

            <div className="course-container">

                {courses.map((course, index) => (
                    <CourseCard
                        key={index}
                        image={course.image}
                        title={course.title}
                        instructor={course.instructor}
                        rating={course.rating}
                        reviews={course.reviews}
                        price={course.price}
                        oldPrice={course.oldPrice}
                    />
                ))}

            </div>

        </section>
    );
}

export default CourseSection;