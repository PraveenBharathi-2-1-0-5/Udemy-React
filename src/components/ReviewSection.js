import React from "react";
import ReviewCard from "./ReviewCard";
import One from "../images/img-1.png"
import Two from "../images/img-2.png"
import Three from "../images/img-3.png"
import Four from "../images/img-4.png"


function ReviewSection() {

    const reviews = [
        {
            review: "The course did a great job explaining AI - from development through application. I appreciated the varying perspectives presented.",
            image: One,
            name: "Cris M.",
            designation: "Google AI Essentials graduate",
            link: "View AI courses >"
        },
        {
            review: "Udemy was truly a game-changer and a great guide for me as we brought Dimensional to life.",
            image: Two,
            name: "Alvin Lim",
            designation: "Technical Co-Founder, CTO at Dimensional",
            link: "View this iOS & Swift course >"
        },
        {
            review: "Udemy gives you the ability to be persistent. I learned exactly what I needed to know in the real world.",
            image: Three,
            name: "William A. Wachlin",
            designation: "Partner Account Manager at Amazon Web Services",
            link: "View this AWS course >"
        },
        {
            review: "I loved the course about AI Studio. I was not aware of this Google tool, but immediately after taking it, I put it to use.",
            image: Four,
            name: "Ben C.",
            designation: "Google AI Professional Certificate graduate",
            link: "View Google AI Certificates >"
        }
    ];

    return (
        <section className="review-section">

            <h2>
                Join others transforming their lives through learning
            </h2>

            <div className="review-container">

                {reviews.map((item, index) => (
                    <ReviewCard
                        key={index}
                        review={item.review}
                        image={item.image}
                        name={item.name}
                        designation={item.designation}
                        link={item.link}
                    />
                ))}

            </div>

        </section>
    );
}

export default ReviewSection;