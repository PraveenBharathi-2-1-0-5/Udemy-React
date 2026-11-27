import React from "react";
import clone from "../images/clone.jpg"

function Navbar() {
    return (
        <nav>
            <img className="udemy-img" src= {clone} alt="Udemy" />

            <button>Explore</button>
            <button>Subscribe</button>

            <input className="bar" type="text" placeholder="🔍 Search" />

            <button>Udemy Business</button>
            <button>🛒</button>
            <button className="one">Log in</button>
            <button className="two">Sign up</button>
            <button>🌐</button>
        </nav>
    );
}

export default Navbar;