import React from "react";
import "../styles/menu.css"

function Menu() {

    const categories = [
        "Coding",
        "Development",
        "Business",
        "Finance & Accounting",
        "IT & Software",
        "Office Productivity",
        "Design",
        "Marketing",
        "Music"
    ];

    return (
        <div className="menu">
            {categories.map((item, index) => (
                <a className="menu-item" key={index}  href="">
                    {item}
                </a>
            ))}
        </div>
    );
}

export default Menu;