import React from "react";
import bigimage from "../images/big-img.jpg"

function Hero() {
    return (
        <section className="image">
            <img
                className="big-img"
                src= {bigimage}
                alt="Udemy promotional banner"
            />

            <div className="ad-box">
                <h2 className="ad-box_1">
                    New customer offer!
                </h2>

                <p className="ad-box_2">
                    Top courses from ₹449.00 when you first visit Udemy
                </p>
            </div>
        </section>
    );
}

export default Hero;